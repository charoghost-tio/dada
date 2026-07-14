# Sterling Estate Agents — React + Vite

## Run it locally (needs Node.js installed — free)
```
npm install
npm run dev
```
Opens at http://localhost:5173

## Deploy for free (no local setup needed)
1. Push this folder to a new GitHub repo (github.com — free account)
2. Go to vercel.com, sign in with GitHub, click "Import Project", pick this repo
3. Vercel auto-detects Vite and deploys it — you get a free live URL like
   `sterling-estate-agents.vercel.app` in about a minute
4. Optional: add a custom domain later if the client wants one

## Before sending to the client
Every `[bracketed]` placeholder (address, phone, email, listing details,
TikTok handle) in src/components/Hero.jsx, Listings.jsx, and
QuoteContactFooter.jsx needs to be swapped for real info.

The property photos are Lorem Picsum placeholders (free, but generic) —
swap the `img` URLs in src/components/Listings.jsx for real listing
photos once you have them.
