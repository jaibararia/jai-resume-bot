# Jai Bararia: resume bot

A React page where recruiters ask questions and see the matching resume lines highlighted.

## Run it on your computer

```bash
npm install
npm run dev
```

Local development uses the built-in answers. The Gemini function in `api/chat.js` runs on Vercel.

## Deploy on Vercel

1. Upload these files to a new GitHub repository.
2. In Vercel, choose Add New, then Project, and import the repository.
3. Keep the detected Vite settings and choose Deploy.

## Turn on Gemini (optional)

1. Create a key at https://aistudio.google.com/apikey
2. In the Vercel project settings, add an environment variable named `GEMINI_API_KEY`.
3. Redeploy.

Without a key, or if Gemini is unavailable, the site uses the built-in answers.

## Edit the content

- Resume lines and profile links: `lib/resume.js`
- Built-in answers: `lib/answers.js`
- Downloadable resume: `public/Jai_Bararia_Resume.pdf`

Run `npm test` after editing.
