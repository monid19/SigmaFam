# SigmaFam

A local-first family memory and conversation app, built with React, Vite and Tailwind CSS. Its original page URLs are kept as Vite entry points, with shared React components and state.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm test` for interaction tests, `npm run build` to create the production site in `dist/`, and `npm run preview` to serve that build locally. Deploy the contents of `dist/` to a static host. React modules require a server, so opening the source HTML files directly is not supported.

## The experience

- Set up a family space with your name and an optional space name. If the previous version saved a featured photo in this browser, it is brought into the new journal on setup.
- Keep dated memories with an optional photo and story. Photos must be under 2 MB; browser storage is limited and the app reports when a change cannot be saved.
- Explore English and Dutch conversation prompts, save answers, and return to them later. The prompt transition respects reduced-motion settings.
- Add people to a personal family circle and change your own details.
- Create goals, record progress, and earn milestones based on the things you actually save or complete.

This is a **single-device prototype**: content is stored in the browser's local storage, is accessible to people using that browser, and may be removed when browser data is cleared. There are no accounts, backups, invitations, sharing, or cross-device sync; adding a person does not notify them. A backend and access controls would be needed for a shared family product.

The bundled photos are personal demo content. Replace them or obtain permission before publishing the project in a public portfolio.
