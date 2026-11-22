# Recipe Publisher

A lightweight Android-installable Progressive Web App (PWA). It accepts shared text/links, lets you enter or edit recipe details, generates a standalone HTML recipe page, and publishes that file to a GitHub repository using GitHub's Contents API.

## Deploy on GitHub Pages

1. Copy `index.html`, `manifest.webmanifest`, and `sw.js` into a folder in your existing GitHub Pages repository (for example `recipe-publisher/`).
2. Commit the files.
3. In the repository settings, ensure GitHub Pages is enabled for the branch/folder containing the site.
4. Open the published HTTPS URL in Chrome on Android.
5. Use Chrome's menu > **Install app** or **Add to Home screen**.
6. Open NYT Cooking (or another recipe app), use Share, and select Recipe Publisher. If the share contains only a URL, paste recipe text you are permitted to use into the ingredient and instruction fields.

## Publish recipes

1. Fill in the title, ingredients, and instructions.
2. Optionally add the source URL, attribution, yield, and timing.
3. Create a preview, then download the HTML or publish it directly.
4. For GitHub publishing, enter `owner/repository`, branch, folder, and a fine-grained personal access token with **Contents: Read and write** permission for that repository.
5. The app writes `folder/recipe-name.html` to the selected branch. If that path already exists, it updates the file.

## Security notes

- The token is held only in page memory; it is not stored in local storage or cookies. Close/reload the app to clear it.
- The token is sent only to `api.github.com` when you publish. Use a fine-grained token limited to this one repository and revoke it when no longer needed.
- Do not publish private or copyrighted recipe text unless you have permission. A source link and attribution do not themselves grant republication rights.
- This static PWA does not scrape or bypass paywalls. A shared URL may not contain the recipe itself.

## Share Target limitations

Android share-target support requires the PWA to be installed and a compatible browser. The source app controls what fields it shares. Some apps share only a URL; in that case, manually paste recipe text into the form.
