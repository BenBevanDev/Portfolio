# Content guide

Every change you save in Pages CMS is committed to GitHub, which rebuilds and redeploys the site (usually within a couple of minutes).

## 1. Connect the repository to Pages CMS
1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in with GitHub.
2. Install the Pages CMS GitHub App on your account, allowing it access to this repository.
3. Open the repository. The editor is defined by `.pages.yml`, which is already in the repo.
4. One-off GitHub setup: Settings > Pages > Source: GitHub Actions, custom domain `benbevan.dev`, enforce HTTPS (DNS records: follow GitHub's custom domain guide).

## 2. Add a project
Projects > add an entry. Fill in the title, short description, project type, role and tools. Leave **Published** off until you are happy with it. Draft projects are never built into the live site.

## 3. Add images and other media
Use the image fields (cover image, Image and Gallery blocks). Uploads go to `src/assets/media` and are resized and converted at build time. Always fill in the image description: it is what screen readers read. PDFs go to `public/documents`.

## 4. Create a case study
In **Case study sections**, add blocks: Text section, My contribution (shown with a blue rule so your own work stands out), Image, Image gallery, Video (YouTube or Vimeo URL). Drag blocks to reorder them. Say clearly what you did versus what the team did. Images cannot be placed inside the text editor; use an Image block next to it.

## 5. Embed an itch.io game
On itch.io open the game's dashboard, choose the embed option and copy the iframe code. Paste it (or just its `src` URL) into **Playable build > itch.io embed code**. Add a heading if you like. Only itch.io addresses are accepted; anything else is ignored and no empty section is shown. Visitors click **Load playable build** to start it.

## 6. Publish a development log
Development logs > add an entry. Choose the Project, set the date, write the content, then switch **Published** on. It appears in the archive and on that project's page. The Dev logs menu link only appears once one is published.

## 7. Update your CV
CV holds the text shown on the CV page. To replace the PDF, upload the new file in the CV PDF field and select it; delete the old file from the media library if you like.

## 8. Update contact details
Website settings: email, LinkedIn, GitHub, itch.io and other profiles. Empty links are hidden.
