# Bhoon AI

A simple, responsive AI chatbot starter project for Vercel.

## What's included
- Responsive chat interface
- New chat button and basic chat history for the current page session
- Vercel serverless endpoint at `/api/chat`
- OpenAI API key kept on the server (not exposed in browser code)

## Run locally
1. Install Node.js.
2. In this folder, run `npm install -g vercel`.
3. Run `vercel dev`.
4. Add `OPENAI_API_KEY` to a local `.env` file (never commit or share it):
   ```
   OPENAI_API_KEY=your_api_key_here
   ```
5. Open the local URL shown by Vercel.

## Deploy to Vercel
1. Create a GitHub repository and upload these project files.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import your GitHub repository. The framework preset can be **Other**; no build command is needed.
4. In Project Settings → Environment Variables, add:
   - Name: `OPENAI_API_KEY`
   - Value: your secret API key from the OpenAI API platform
5. Optionally add `OPENAI_MODEL` with a model available to your API account. The default in this starter is `gpt-4.1-mini`.
6. Deploy. If you add or change environment variables later, redeploy the project.

## Important
- Never put your API key in `index.html`, `app.js`, or any public file.
- API usage may cost money. Set usage limits/budget alerts in your API provider account and monitor usage.
- This starter does not include accounts, database-backed chat history, abuse protection, or rate limiting. Add these before promoting it widely.
- A deployment URL is public to anyone who has it. Do not put personal information in the demo.
