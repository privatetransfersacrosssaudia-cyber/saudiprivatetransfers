This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Use npm 10, not npm 11

`package.json` pins `"packageManager": "npm@10.9.2"`, because that is the npm
on the Cloudflare builder that installs this project for real.

This matters more than it looks. npm 10 and npm 11 disagree about whether
some optional peer dependencies belong in the lockfile. Running `npm install`
under npm 11 pruned `diff@9.0.0` from `package-lock.json`, npm 10 then refused
the lockfile as out of sync, and every deploy failed for four days before
anyone read the build log.

So:

- If your npm is 11.x, either `corepack enable` (which honours the pin) or run
  installs as `npx npm@10.9.2 install`.
- After changing dependencies, verify with **`npx npm@10.9.2 ci --dry-run`**.
  Plain `npm ci --dry-run` under npm 11 proves nothing: it is the resolver
  that drops the entry, so it will never object to its own output.

Note that npm does not enforce `packageManager` by itself — only corepack
does. The pin tells the Cloudflare builder and anyone reading this file; it
cannot stop a local npm 11 from rewriting the lockfile.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
