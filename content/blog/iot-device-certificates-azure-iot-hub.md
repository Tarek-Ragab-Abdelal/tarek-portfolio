---
title: "Provisioning IoT Devices with X.509 Certificates Without Shipping Secrets"
excerpt: "Give every device its own X.509 certificate from a CA you control, keep the key on the chip, provision through DPS and rotate over OTA."
date: "2026-12-13"
tags: ["IoT", "Security", "Azure", "Firmware"]
coverImage: "/images/blog/iot-device-certificates-azure-iot-hub.jpg"
---

Every connected device needs an identity the cloud can trust, and the worst place to put that identity is a secret shared by the whole fleet and compiled into the firmware. The approach I trust is one X.509 certificate per device, issued by a certificate authority you control, with the private key generated and kept in protected storage on the device, so no secret ever travels through your build pipeline. In 2023 I worked on device provisioning and certificate management on a freelance project for Signal Dynamic, writing firmware for a universal IoT module that talked to Azure IoT Hub with OTA updates and telemetry. Together with my years writing ESP32 and STM32 firmware, that shaped the model I use today, described here in Azure terms but applicable to most IoT platforms.

## Why a shared key is a fleet-wide liability

The tempting first version is a single symmetric key or connection string built into the firmware image. Provisioning is trivial and the demo works on day one.

The problem is that firmware is not a secret. Anyone with physical access to one device can try to dump its flash, and anyone with access to your build artefacts, CI logs or an old release may already have the key without touching hardware. Once it leaks, every device in the field is compromised at once. You cannot revoke it for one unit, because there is only one, and you cannot tell real devices from impostors, because they all present the same credential.

Per-device identity changes the blast radius. If one device is extracted, you lose one device. You can see which identity is misbehaving, block it, and leave the rest of the fleet running.

## Per-device certificates chained to a CA you own

The structure I recommend has three layers:

- **A root CA** that you control and keep offline. It signs almost nothing.
- **An intermediate CA** signed by the root and used to issue device certificates. If it is compromised, you replace the intermediate without touching the root.
- **A device certificate** per unit, signed by the intermediate, with the device's unique ID in the subject common name.

The important property is that the device's private key is never in your hands. The device (or its secure element) generates the key pair and produces a certificate signing request, and only the CSR leaves the device. The provisioning station forwards it to the issuing CA and writes the signed certificate back. A certificate is public information. The key that makes it useful never leaves the chip.

## How the Device Provisioning Service flow works

Azure IoT Hub Device Provisioning Service (DPS) sits between the device and your hubs, so the device does not need to know which hub it belongs to when it leaves the factory. It only needs the DPS endpoint, your ID scope and its certificate.

The flow, at a high level:

1. The device opens a TLS connection to DPS and presents its certificate chain.
2. DPS validates the chain and matches the device to an enrollment.
3. DPS applies the enrollment's allocation policy, picks an IoT Hub, and registers the device identity there.
4. DPS returns the assigned hub and device ID.
5. The device connects to that hub with the same certificate and starts sending telemetry.

The device never holds a hub connection string, and moving devices between hubs becomes a provisioning decision rather than a firmware change.

I prefer caching the assignment on the device and only re-running provisioning on first boot, after an authentication failure, or after a certificate change. Calling DPS on every boot works, but it puts the provisioning service on your steady-state path.

## Group enrollment vs individual enrollment

DPS offers two ways to say "this device is allowed in."

**Individual enrollment** is tied to a single device's certificate. It gives per-device control, but it means creating an entry for every unit, which does not fit a manufacturing process well.

**Group enrollment** is tied to a CA or intermediate certificate. Any device whose certificate chains up to it is accepted, so you register the intermediate once and every device it signs can provision without per-unit cloud work. The tradeoff is that the group trusts everything that intermediate signs, so its key deserves the same protection as any production signing key.

My default is group enrollment for the fleet and individual enrollment as a precision tool, especially for revocation.

## Where the private key should live

On the device, in the most protected storage the hardware offers, and nowhere else.

- **A secure element** is the best option when the board has one. The key is generated inside the chip, cannot be read out, and signing happens inside the chip during the TLS handshake.
- **Protected flash** is the fallback on MCUs without one. On chips that support it, that means flash encryption, secure boot so only signed firmware runs, and readout and debug protection enabled in production.
- **Never in the repository, the firmware image or build artefacts.** If a private key appears in a CI log, a container layer or a release zip, treat it as leaked.

A useful test: if your build server were compromised, could the attacker impersonate a device? The answer should be no.

## Plan for expiry before you ship

A device with an expired certificate cannot connect, and it is easy to set a validity period early and forget it. Settle these before the first unit ships:

- **Pick validity periods deliberately.** Root longest, intermediate shorter, device certificates shorter still, tied to how confident you are that you can rotate.
- **Give the device a sane clock.** TLS validation depends on the current time. Sync time before connecting, and decide what happens when that fails.
- **Track expiry per device in the cloud,** so you can see which devices expire soon before it becomes urgent.
- **Plan for the server side too.** Devices validate the platform's TLS certificates against their own trust store, and cloud providers, Azure included, have changed the roots behind their endpoints before. The trust store needs to be updatable.

## OTA is your rotation channel

The only practical way to rotate certificates on deployed devices is the channel you already use for firmware updates, so OTA has to be reliable before rotation can work. The flow I like keeps the key on the device:

1. The cloud flags a device for rotation, ahead of expiry or on demand.
2. The device generates a new key pair in protected storage and sends a CSR.
3. Your backend has the issuing CA sign it and sends the new certificate back.
4. The device stores the new certificate next to the old one, re-provisions with it, and confirms a successful connection.
5. Only then does it discard the old key and certificate.

Step 5 is the one to get right. If a device throws away its working identity before the new one is confirmed, a power cut at the wrong moment leaves it unable to connect at all, and recovery means a site visit.

```cpp
void connectToCloud() {
  syncClockOrBackOff();  // certificate checks need a sane clock

  Identity id = secureStore.activeIdentity();  // key never leaves protected storage
  if (!cache.hasAssignedHub() || needsReprovision) {
    ProvisioningResult r = provisionWithDps(id);
    if (!r.ok) {
      logEvent("dps_failed", r.status, id.certSerial());
      backOffAndRetry();
      return;
    }
    cache.storeAssignment(r.hub, r.deviceId);
  }

  connectToHub(cache.hub(), cache.deviceId(), id);
  logEvent("connected", id.certSerial(), id.notAfter());
}
```

## Revoking a single device

When one device is lost, stolen or behaving strangely, you need to remove it without affecting the rest of the group. With group enrollment, create a disabled individual enrollment for that device, which takes precedence over the group so DPS refuses to provision it again.

That stops future provisioning, but it does not remove an identity the device already has in an IoT Hub. So revocation is two steps: block it at DPS, and disable or delete its identity in the hub it was assigned to. I would not count on anything further down the stack checking revocation lists for you. Plan around the controls you know the platform enforces: the enrollment and the hub's device registry.

If the intermediate CA itself is compromised, issue a new intermediate, register it with DPS alongside the old one, rotate devices onto it over OTA, then remove the old one. That is far easier if rotation already works.

## What to log

On the device: certificate serial and expiry at boot, provisioning results, TLS failure reasons and each rotation step. Never the private key.

In the cloud: provisioning attempts per registration ID, the matched enrollment, the assigned hub, connection events and per-device certificate expiry. Rising provisioning failures are often the first sign that the chain, the clock or the trust store is wrong.

## The short version

- A shared key in firmware is one leak away from compromising every device. Use per-device identity.
- Issue device certificates from an intermediate CA you control, under an offline root.
- Generate keys on the device and keep them in a secure element or protected flash. Only CSRs and certificates move.
- Use DPS so devices are assigned to hubs at provisioning time, not build time.
- Use group enrollment for the fleet and individual enrollments for exceptions and revocation.
- Plan expiry, device clocks and trust store updates before the first unit ships.
- Rotate over OTA and keep the old identity until the new one is confirmed.
- Revoke at both DPS and the hub registry, and log enough to see problems early.
