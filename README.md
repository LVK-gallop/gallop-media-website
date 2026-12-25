# Gallop Media — Website

A modern, responsive landing page for Gallop Media, a creative production, distribution, and strategy company working with ambitious technology and hardware brands.

The website is designed to communicate Gallop Media's capabilities, establish its brand positioning, and generate qualified business enquiries through an integrated lead-generation and booking experience.

## Project Overview

**Project:** Gallop Media Website  
**Type:** Marketing Website / Landing Page  
**Version:** V1 — MVP  
**Status:** In Development

### Objectives

- Communicate Gallop Media's brand positioning and value proposition.
- Showcase creative production, CGI, distribution, and strategic capabilities.
- Build credibility with prospective enterprise and technology clients.
- Generate qualified leads and business enquiries.
- Enable prospective clients to schedule meetings directly through the website.

## Technology Stack

| Technology | Purpose |
|---|---|
| Astro | Frontend framework |
| TypeScript | Type safety and maintainability |
| Tailwind CSS | Styling and responsive UI |
| Git & GitHub | Version control and collaboration |
| Vercel | Hosting and deployment |
| Calendly | Meeting scheduling |

## Project Structure

```text
gallop-media-website/
│
├── public/                 # Static assets
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── components/         # Reusable UI components
│   ├── layouts/            # Shared page layouts
│   ├── pages/              # Website routes
│   └── styles/             # Global styles
│
├── .gitignore
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (a version supported by Astro)
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/LVK-gallop/gallop-media-website.git
```

Navigate to the project directory:

```bash
cd gallop-media-website
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The local development server will be available at:

`http://localhost:4321`

### Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build locally |
| `npm run astro` | Access Astro CLI commands |

## Integrations

The following integrations are planned for V1:

### HubSpot CRM
- Capture prospective client enquiries.
- Store submitted contact information.
- Manage leads through the client's CRM pipeline.
- Enable website tracking and analytics.

### Calendly
- Embed meeting scheduling directly into the website.
- Allow prospective clients to book consultations.
- Provide a streamlined booking experience.

### Vercel
- Continuous deployment through GitHub.
- Production deployment from the `main` branch.
- Preview deployments for development and feature branches.

## Development Workflow

The project follows a feature-branch Git workflow.

| Branch | Purpose |
|---|---|
| `main` | Production-ready code |
| `development` | Integration and testing |
| `feature/*` | Individual features and development tasks |

### Contribution Workflow

1. Start from the latest `development` branch.
2. Create a feature branch for the task.
3. Implement and test the changes locally.
4. Commit changes using descriptive commit messages.
5. Push the feature branch to GitHub.
6. Open a Pull Request targeting `development`.
7. Review and merge approved changes.
8. Merge tested and approved releases into `main`.

### Commit Convention

Use descriptive commit messages:

- `feat:` New functionality
- `fix:` Bug fixes
- `style:` Styling and UI changes
- `refactor:` Code restructuring
- `chore:` Configuration and maintenance
- `docs:` Documentation changes

Examples:

```text
feat: implement responsive navbar
feat: add hero section
fix: resolve mobile navigation issue
chore: configure astro and tailwind
docs: update project documentation
```

## SEO, AEO and GEO

Metadata, JSON-LD, `robots.txt`, `sitemap-index.xml` and `llms.txt` are generated at build time from the files in `src/data/`. Search indexing is **on** for the live site (Vercel Production) and off everywhere else; set `PUBLIC_ALLOW_INDEXING=false` in Vercel Production to block it again. Guide, content rules and pre-launch checklist: [`docs/SEO.md`](docs/SEO.md).

## Deployment

The website will be deployed through Vercel, connected to the client's GitHub repository.

Production deployments will use `main`, while development and feature branches will be used for preview deployments and testing.

## Project Notes

- The initial implementation will use temporary content and placeholder assets.
- Final UI implementation will follow the approved design files.
- API credentials and environment-specific configuration must never be committed to the repository.
- All integrations must be tested before production release.

---

**Gallop Media Website**  
Internal development repository.