# Personal homepage

Website: https://jyssys.github.io

About, Publications, and CV, with anonymous placeholder content. No custom domain,
paid service, analytics, or API key is needed.

## Local development

Use Node.js 22.12+ (or a supported newer version).

```sh
npm ci
npm run dev
```

## Edit your information

- `website/src/content.ts`: name, headline, research tags, social links,
  publications, updates, and the CV PDF path. Empty links render as unavailable
  labels instead of taking visitors to someone else's website.
- `website/src/App.tsx`: biography and CV section text.
- `website/src/style.css`: layout, typography, and responsive styles.
- `website/public/profile.svg`: anonymous illustration. To use a real photo,
  add it to `website/public/` and change `PHOTO_SRC` in
  `website/src/components/ProfilePhoto.tsx`.
- `website/index.html`: browser title and search description.

For a CV, place `cv.pdf` in `website/public/` and set `profile.cvUrl` to
`'/cv.pdf'`. Add publication images the same way and set their `image` paths.
The sample publication entries are placeholders, not actual research claims.

## Build and publish

```sh
npm run build
```

The build checks TypeScript, produces `dist/`, and copies the production
`index.html`, `assets/`, and public files to the repository root. Commit the
source and those generated files together. Do not edit the root `index.html`
or `assets/` directly; the next build replaces them.

In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, then
**main** and **/ (root)**. GitHub Pages serves the committed production files;
no Actions workflow, SSH key, domain purchase, or DNS configuration is required.
After later edits, rebuild and push to publish the changes.

## Design reference

Adapted from [Hyewon Lee's homepage](https://www.hyewon.me/) and its
[public source](https://github.com/hye1ee/hyewon-me), reference commit
`27211fefa40945a23c67ab15feeedc08db8ec2df`. The profile mosaic and pixel face
components retain the original interaction design. The navigation was reduced
to three entries and the original personal content, images, papers, and links
were replaced with anonymous placeholders. Original Git history is not imported.
