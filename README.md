# NeuralFlow AI — Website v1.0

A mobile-first, responsive landing page for NeuralFlow AI. Built with plain HTML, CSS and JavaScript so it can be edited from a phone and hosted as a static site.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive dark navy / electric blue design
- `app.js` — mobile navigation, enquiry email handoff and scripted chatbot demo

## Run locally
Open `index.html` in a browser. No build tools or package installation are required.

## Publish with GitHub Pages
1. Open your repository on GitHub.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `styles.css`, `app.js` and `README.md` (upload the files themselves, not the ZIP).
4. Commit the files to the `main` branch.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select `main` and `/ (root)`, then Save.
8. Wait for GitHub Pages to publish the site. The URL will appear in the Pages settings.

## Before public launch
- Replace `hello@neuralflow.ai` in `app.js` with an email address you control.
- Add a real form backend if you want enquiries stored online. The current form opens the visitor's email app; it does not save submissions.
- The chatbot is a scripted demo, not a live AI integration. Do not describe it as a production AI agent until connected to a secured backend.
- Add a privacy policy and terms before collecting personal information.
- Use only API keys stored server-side. Never put Gemini/OpenAI secrets in browser JavaScript or commit them to GitHub.

## Zero-budget note
The site itself is static and can be hosted on GitHub Pages at no charge subject to GitHub's current plan and Pages limits. A custom domain, email hosting, AI API usage, WhatsApp messaging and production automation hosting may cost money.
