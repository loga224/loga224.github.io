# Loganathan’s healthcare IT portfolio

The [live portfolio](https://loga224.github.io/) is a static React, TypeScript and Vite site on GitHub Pages. Deployment runs on pushes to main and can be started from the Actions tab.

## Edit content

- Update the headline, overview and contact links in `src/constants/config.ts`.
- Update employment, education, skills and certifications in `src/constants/index.ts`. Add certificate previews after public approval and redaction.
- Update project details, status, links and images in `src/constants/projects.ts`. Store public images in `public/` and reference them with root-relative paths. Cards without project screenshots show labeled concept illustrations.
- Replace `public/resume.pdf` with a public copy that excludes private contact details and identifiers.
- Update sharing metadata in `index.html` and the image in `public/social-preview-india-uae.png`.

## Preview and deploy

Use Node.js 24. Run `npm ci`, then `npm run dev`. Run `npm run ts:check`, `npm run lint` and `npm run build` before pushing to main. Run `npm run preview` to preview a production build.

## Credits

Adapted from [Amna Khan’s portfolio](https://github.com/AmnaKhan1323/Portfolio) under the included MIT license. [Gaming Desktop PC](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by Yolala1232 and [Stylized planet](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by cmzw are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Camera framing and lighting have been adjusted. Full model notices are in their respective public asset directories.
