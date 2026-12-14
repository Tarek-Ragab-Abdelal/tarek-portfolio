# Tarek Ragab Portfolio (Next.js)

SEO-first personal portfolio rebuilt with Next.js App Router, static export, and GitHub Pages deployment.

## Stack

- Next.js (App Router, static export)
- React + TypeScript
- Tailwind CSS
- Framer Motion
- Markdown blog pipeline (`gray-matter`, `remark`)

## Features

- Static SEO-friendly pages and blog posts
- JSON-LD structured data (Person, Website, Projects, FAQ)
- Interactive project showcase and animated sections
- Blog as Markdown content under `content/blog`
- GitHub Pages workflow publishing from `out/`

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build for production

```bash
npm run build
```

This generates a static site in `out/` for GitHub Pages.

## Writing

Articles published on the site ([all posts](https://www.tarekragab.com/blog/)):

- [When a Reporting Project Turns Into a SQL Server to PostgreSQL Migration](https://www.tarekragab.com/blog/when-reporting-turns-into-a-database-migration/)
- [Provisioning IoT Devices with X.509 Certificates Without Shipping Secrets](https://www.tarekragab.com/blog/iot-device-certificates-azure-iot-hub/)
- [Rate Limits Are a Design Input, Not an Error to Retry](https://www.tarekragab.com/blog/rate-limits-are-a-design-input/)
- [LLM Automation Pipelines Need the Boring Parts Most](https://www.tarekragab.com/blog/llm-automation-pipelines-need-boring-engineering/)
- [Moving Zapier and Make.com Workflows to n8n Without Breaking the Business](https://www.tarekragab.com/blog/migrating-zapier-make-workflows-to-n8n/)
- [Why "Rules Evaluated: 0" Is an Architecture Smell](https://www.tarekragab.com/blog/rules-evaluated-zero-architecture-smell/)
- [ACK, RETRY, DROP: Designing Batch APIs That Survive Bad Networks](https://www.tarekragab.com/blog/ack-retry-drop-batch-apis-bad-networks/)
- [Idempotency Keys Are Not Just for Payments](https://www.tarekragab.com/blog/idempotency-keys-not-just-for-payments/)
- [Shadow Mode Is the Most Underrated Feature Flag](https://www.tarekragab.com/blog/shadow-mode-underrated-feature-flag/)
- [Why Your Worker Needs Its Own Architecture, Not Just process.env.WORKER=true](https://www.tarekragab.com/blog/worker-needs-its-own-architecture/)
- [Why "Tenant ID Everywhere" Is Not Enough for Multi-Tenant Isolation](https://www.tarekragab.com/blog/multi-tenant-isolation-tenant-id-not-enough/)
- [How I Actually Use AI Tools as a Software Engineer](https://www.tarekragab.com/blog/ai-tools-for-software-engineers/)
- [How I Rebuilt My Portfolio for SEO with Next.js](https://www.tarekragab.com/blog/rebuilding-my-portfolio-with-nextjs/)
- [REST vs WebSockets vs MQTT: Choosing the Right Protocol for your Projects](https://www.tarekragab.com/blog/rest-vs-websockets-vs-mqtt-iot/)
- [Engineering Lessons from Data and IoT Product Work](https://www.tarekragab.com/blog/engineering-lessons-from-data-and-iot-projects/)
- [Design Patterns in Embedded Development: A Practical Approach](https://www.tarekragab.com/blog/design-patterns-in-embedded-development-practical-approach/)
- [C++ Project Template with CMake and VSCode](https://www.tarekragab.com/blog/cpp-project-template-cmake-vscode/)
- [Rebuilding the GF3 Licenser Desktop App with Flutter](https://www.tarekragab.com/blog/rebuilding-gf3-licenser-desktop-app-flutter/)
- [IoT Solution Design Talk at AUC (Made In Egypt 2023)](https://www.tarekragab.com/blog/iot-solution-design-talk-at-auc/)
- [Maze-Solver Robot: pi-bot](https://www.tarekragab.com/blog/maze-solver-robot-pi-bot/)
- [Throwback: Introduction to IoT Session at HTI](https://www.tarekragab.com/blog/throwback-introduction-to-iot-session-hti/)

## Content editing

- Main profile/projects: `lib/portfolio-data.ts`
- Blog posts: `content/blog/*.md`

## Deploy

Push to `main` and GitHub Actions deploys the `out/` folder to GitHub Pages.
