# Skillentia AI Tutor — standalone landing page

This is an independent marketing site for **Skillentia AI Tutor**, built outside the uploaded app codebase.

## What it includes
- Premium standalone landing page
- Same soft blue / white product DNA as the original app
- Hybrid visual treatment: dark cinematic hero + light informative sections
- Slow-motion depth and 3D-style layered panels
- Product storytelling for:
  - Speaking
  - Listening
  - Reading
  - Writing
  - Coach Mode
  - Examiner Mode
- Waitlist form
- Google Sheets integration path

## Local setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Copy the env file
   ```bash
   cp .env.example .env.local
   ```
3. Put your Google Apps Script web app URL in `.env.local`
4. Run the project
   ```bash
   npm run dev
   ```

## Google Sheets integration
This project includes:
- `app/api/waitlist/route.ts` — Next.js endpoint that forwards form submissions
- `google-apps-script/Code.gs` — Apps Script template that appends rows to a Google Sheet

### Steps
1. Create a Google Sheet.
2. Open **Extensions → Apps Script**.
3. Paste in the contents of `google-apps-script/Code.gs`.
4. Save and deploy it as a **Web App**.
5. Set access so your landing page can post to it.
6. Copy the deployed URL.
7. Add that URL to `.env.local` as `GOOGLE_APPS_SCRIPT_URL`.

## Suggested deploy target
Vercel works well for this setup.
