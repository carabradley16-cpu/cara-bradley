# Keeping carabradley.net Current

## What happened (so this doesn't happen again)

For months, edits to the site were only deployed with `vercel --prod` from Terminal and never committed to git. Meanwhile, a Vercel Deploy Hook called "Daily Sparks Update" was firing roughly once a day, rebuilding the site from whatever was on GitHub's `main` branch. Since `main` was frozen at an old commit, that daily rebuild kept silently reverting the live site to old content.

Git and GitHub are now caught up. To keep it that way, follow the rule below every time.

## The rule

After making any change to the site — a page edit, a config change, a new component — do two things before considering the work done:

```
git add -A
git commit -m "describe the change"
git push origin main
```

That's it. Vercel is connected to the GitHub repo and auto-deploys on every push to `main`. Pushing *is* the deploy.

## Stop using `vercel --prod`

It still works, but it deploys straight from your local folder without touching git. That's the exact gap that let the site drift out of sync before. Once GitHub connection was set up, it became unnecessary — `git push` deploys the same thing, and it also keeps git as an accurate record of what's actually live.

## Why this matters even more here

The "Daily Sparks Update" hook is still active and still firing on its own schedule (we weren't able to pin down what triggers it — it's not in this codebase, not a Vercel integration, not a GitHub Action, and not a scheduled job on your Mac). It will keep rebuilding from `main` automatically. As long as `main` reflects your latest work, that's harmless. If changes are ever left uncommitted or unpushed, the next time it fires, the live site will show whatever was last pushed — not your newest local edits.

## One more thing: YouTube

The "Sparked on YouTube" section on the Watch & Listen page and homepage embeds a specific curated playlist — **"Best of Sparked — Start Here"** — not your channel's latest uploads automatically. If you want a new video featured on the site, add it to that playlist yourself on YouTube.
