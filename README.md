# EventNexus India

React + TypeScript + Vite frontend for the EventNexus India concert and event platform.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open Terminal in VS Code and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
npm run preview
```

The production-ready website is generated in the `dist` folder.

## Upload to GitHub

1. Create a new **public** repository on GitHub, for example `eventnexus-india`.
2. Extract this project ZIP.
3. Upload the contents of the extracted `eventnexus-github` folder to the repository root. Make sure `package.json`, `index.html`, `src/`, and `.github/` are at the root level.
4. Commit the files to the `main` branch.

## Deploy with GitHub Pages

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.

1. Open your GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push/commit to `main`, or run the workflow from **Actions**.
5. After the workflow succeeds, open the Pages URL shown in **Settings → Pages**.

## Important limitations to address before a real launch

- This is currently a frontend-only app. Booking data and settings are stored in the visitor's browser using `localStorage`; they are not shared across users or devices.
- The source calls `/api/nexus-ai` and then attempts a Gemini API request with an empty API key. The AI assistant will not work as a real public service until you create a secure backend/API endpoint. **Do not put a Gemini API key in frontend code or commit it to GitHub.**
- The displayed events, availability, prices, UPI details, and ticket flows are demo data/UI unless connected to verified event, payment, and ticketing services.
- Do not use this demo flow to collect real payments or issue real tickets until server-side payment verification, secure booking storage, authentication, and QR validation are implemented.
- The app uses browser APIs such as camera/microphone in some features; these generally require HTTPS and user permission.

## Project structure

```text
eventnexus-github/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── src/
│   ├── App.tsx       # Existing EventNexus application code from Gemini
│   ├── index.css     # Tailwind directives and global styles
│   └── main.tsx      # React entry point
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```
