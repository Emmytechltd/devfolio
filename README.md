# Developer Portfolio - React Port

This workspace contains a quick React (Vite) port of the original static template so you can run and iterate on it locally.

Getting started (Windows PowerShell):

1. Install dependencies:

```powershell
npm install
```

2. Run development server:

```powershell
npm run dev
```

Notes:
- The project keeps the original `css/`, `img/`, `lib/`, and `mail/` folders. Vendor scripts are included in `index.html` via CDN and local `lib/` assets.
- After the app mounts, the original `js/main.js` is loaded to initialize behaviors (typed text, wow animations, isotope filter, etc.). Some plugins depend on jQuery and direct DOM access; for a full React rewrite we'd replace these with React-friendly components.
