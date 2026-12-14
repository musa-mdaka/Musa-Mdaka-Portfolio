# Musa Mdaka — Portfolio

Personal portfolio & studio showcase for **Musa Mdaka** (Application Development, Artificial Intelligence, Cybersecurity, Skyframe Studios & IGNIT3), built with React, TypeScript, Tailwind CSS, and Firebase (Auth + Firestore).

## Local Development

```bash
npm install
npm run dev
```

## Production Build (Netlify / GitHub)

```bash
npm run build
```

Deploy the generated `dist/` folder directly to Netlify (`musa-mdaka-portfolio.netlify.app`) or connect your GitHub repository (`github.com/musa-mdaka`) with build command `npm run build` and publish directory `dist`.

## Firebase Features

- **Verified Client Inquiries (`/inquiries`)**: Visitors can sign in with Google to submit inquiries and track response status (`new`, `reviewed`, `replied`, `archived`), or use the direct email fallback.
- **Portfolio CMS (`/projects`)**: Owner access (`musamdpu@gmail.com`) unlocks the **Studio Admin** console to manage inquiries and publish or edit case studies live.
- **Security Rules (`firestore.rules`)**: Hardened attribute-based rules with strict schema validation, PII isolation, and ESLint security verification (`npx eslint firestore.rules`).
