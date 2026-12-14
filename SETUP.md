# Setup (once, about 20 minutes)

Never paste a token into a chat, a file or a commit. Tokens only go in GitHub Secrets.

## 1. GitHub repo
Create an empty **public** repo called `pbc-instagram`. It must be public because Instagram
downloads each image from a public link. It holds only posts, captions and the script.

## 2. Meta app
1. Go to https://developers.facebook.com, log in, then My Apps > Create App.
2. Choose the Instagram use case (managing messaging and content on Instagram). Name it `PBC Publisher`.
   "Instagram" cannot be in the name.
3. Open the API setup with Instagram login page.
4. Make sure the permissions include `instagram_business_basic` and `instagram_business_content_publish`.
5. Under "Generate access tokens", add the PC Builders Canada account and log in. If Meta asks for a
   tester role first, add the account under App roles, then accept in Instagram: Settings > Website
   permissions > Apps and websites > Tester invites.
6. Click Generate token and copy it.

Meta renames these menus often. If a screen looks different, send Claude a screenshot with the token hidden.

## 3. Save the Instagram token
Repo > Settings > Secrets and variables > Actions > New repository secret.
Name: `IG_ACCESS_TOKEN`. Value: the token.

## 4. Let the token renew itself
1. GitHub > Settings > Developer settings > Fine-grained tokens > Generate new token.
2. Only the `pbc-instagram` repo. Repository permissions: Secrets, read and write. Nothing else.
3. Save it in the same place as step 3, named `SECRETS_PAT`.

This token expires too (you pick the date). Put a reminder in your calendar.

## 5. Test
Actions > Daily Instagram post > Run workflow, with "dry run" ticked. It prints the next post
without publishing. Untick it to publish for real.

## Every week
- A post only goes out when its `post.json` says `"approved": true`.
- Posts go out in folder order, one a day, around 5:17 pm Toronto time (6:17 pm in summer).
  GitHub can run late.
- To pause: Actions > Daily Instagram post > Disable workflow.
- To redraw images after an edit: `node source/render.mjs`
