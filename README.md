# Sham Arabic E-commerce App

This is an Arabic RTL e-commerce prototype built with [Next.js](https://nextjs.org) and [v0](https://v0.app).

## Development requirements

- Node.js `24.18.0` (Node.js 24 LTS), declared in `.nvmrc`
- npm `11.x`; npm `11.17.0` is the verified package-manager version recorded in `package.json`

Node.js 24 LTS is the repository baseline because it is supported by Next.js 16, whose minimum is Node.js 20.9. npm is the only supported package manager because `package-lock.json` is committed. Do not use Yarn or pnpm for this repository.

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_ar0oCooNsVfeK10yuHnzUQkHfLYa)

## Getting started

If you use nvm, select the declared runtime:

```bash
nvm use
```

Verify the runtime and package manager:

```bash
node --version
npm --version
```

Install exactly the dependencies recorded in the committed lockfile:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Run the repository quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

<a href="https://v0.app/chat/api/kiro/clone/ahmed-al-hatem/v0-arabic-e-commerce-app" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>
