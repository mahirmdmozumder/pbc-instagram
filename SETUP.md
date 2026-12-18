# Setup (once, about 20 minutes)

Never paste a token into a chat, a file or a commit. Tokens only go in GitHub Secrets.

## 1. GitHub repo
Create an empty **public** repo called `pbc-instagram`. It must be public because Instagram
downloads each image from a public link. It holds only posts, captions and the script.

## 2. Meta app
1. Go to https://developers.facebook.com, then My Apps > Create App. Choose the Instagram use case.
   The app must belong to a business portfolio.
2. Open API setup with Unified login and select the "Instagram API (Unified Login)" configuration.
   It needs `instagram_basic` and `instagram_content_publish`, with expiration set to Never.
3. Give the Instagram account the Instagram Tester role, then accept the invite in Instagram.
4. Under "Generate access tokens", click Generate token. It is shown only once.

## 3. Save the Instagram token
Repo > Settings > Secrets and variables > Actions. Name: `IG_ACCESS_TOKEN`. Value: the token.

If posting stops with a token error, generate a new one and replace this secret.

## 4. Test
Actions > Daily Instagram post > Run workflow, with "dry run" ticked. It prints the next post
without publishing. Untick it to publish for real.

## 5. LinkedIn page
Posts also go to the company page through Buffer (free plan).
1. Connect only the PC Builders Canada page in Buffer, not a personal profile.
2. Create an API key in Buffer under Settings > API, with permission to create and read posts and to read and write assets.
3. Save it as the repository secret `BUFFER_API_KEY`.

## Every week
- A post only goes out when its `post.json` says `"approved": true`.
- Posts go out in folder order, one a day, from 9:00 am Toronto time.
  Posts marked `"slot": "pos"` go out from 5:00 pm instead, from their `not_before` date.
  GitHub often starts timed runs late or skips them, so the workflow tries every 30 minutes
  (9 am to about 3:30 pm, and 5 pm to about 8:30 pm). The first run that gets through posts;
  a post can be an hour or more late, and on a bad day a slot can be missed and the queue moves back a day.
- `"only_on"` takes one date or a list, e.g. `["2026-12-24", "2026-12-25"]`, for a post that must go out on one of those days.
- To pause: Actions > Daily Instagram post > Disable workflow.
- To redraw images after an edit: `node source/render.mjs`
