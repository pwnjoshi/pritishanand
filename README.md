# re:Invent Quest leaderboard

Phone-first React site (Vite) for the AWS with Pritish re:Invent Quest.

## Run it locally
npm install
npm run dev

## Put it on Vercel
1. Push this folder to a new GitHub repo.
2. vercel.com > Add New > Project > import the repo. Vercel detects Vite. Click Deploy.

## Make the scores live
1. Google Sheet > File > Share > Publish to web.
2. First dropdown: **Leaderboard** only (never "Entire document": that exposes the form responses).
3. Second dropdown: Comma-separated values (.csv). Publish and copy the link.
4. Vercel > Project > Settings > Environment Variables: add `VITE_CSV_URL` = that link. Redeploy.

Without the link, the site shows the saved scores in `src/data/snapshot.js`.

## Add photos
Put Pritish's own photos in `public/photos/` and list them in `PHOTOS` in `src/config.js`.
The photo strip stays hidden until you add at least one.

## Files you'll edit
- `src/config.js`: closing time, form link, photos
- `src/data/snapshot.js`: saved scores (backup only)
