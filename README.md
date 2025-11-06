# Redwood November Birthday Slideshow

Small React + Vite app that displays a slideshow of staff members with November birthdays for Redwood Furniture.

## Quick setup

1. Install dependencies

```bash
npm install
```

2. Add required public assets in the `public/` folder:
- `public/bg.png` — background image used by the slideshow
- `public/logo.png` — logo used as fallback and main logo
- `public/staff/*.jpg` — staff photos (already included for several staff members)

3. Run the dev server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
npm run preview
```

## Notes & checklist before pushing to GitHub
- Ensure `public/bg.png` and `public/logo.png` exist and are correct.
- Confirm staff photos are present in `public/staff/` (the repo already contains several).
- Lint and test (if you have lint/test scripts): `npm run lint`, `npm test`.
- Add a LICENSE file if needed.

If you'd like, I can add a basic GitHub Actions workflow for building the project on push.
