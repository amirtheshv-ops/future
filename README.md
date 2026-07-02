# ChatClone

A ChatGPT-style chat app built with Next.js (App Router) + the Anthropic API, with streaming responses, a conversation sidebar, and markdown rendering.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the env example and add your API key:
   ```bash
   cp .env.local.example .env.local
   ```
   Then edit `.env.local` and set:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```
   Get a key at https://console.anthropic.com/

3. Run the dev server:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## How it works

- `app/page.tsx` — main chat UI, holds conversation state client-side, streams the assistant's reply token-by-token.
- `app/api/chat/route.ts` — server route that calls the Anthropic API with streaming enabled and pipes text chunks back to the browser.
- `app/components/Sidebar.tsx` — conversation list (currently in-memory, resets on refresh).
- `app/components/ChatMessage.tsx` — renders each message, with markdown support (code blocks, lists, etc.).

## What's NOT included yet (next steps)

- **Persistence**: conversations live in React state only and vanish on refresh. To persist, add a database (e.g. Postgres via Prisma, or Supabase) and save/load conversations by ID.
- **Auth**: no login system. Add NextAuth.js or Clerk if you want multiple users with separate histories.
- **Editing/regenerating messages**, stopping generation mid-stream, file uploads, etc. — all reasonable next features once the core loop above feels solid.

## Deploying

Easiest path is Vercel (same company as Next.js):
```bash
npm i -g vercel
vercel
```
Set `ANTHROPIC_API_KEY` as an environment variable in the Vercel project settings.

## Swapping models/providers

The model is set in `app/api/chat/route.ts` (`model: 'claude-sonnet-4-6'`). To use OpenAI instead, swap the Anthropic SDK call for the OpenAI SDK's streaming chat completion — the rest of the app (state management, UI) doesn't need to change since it just consumes a plain text stream.
