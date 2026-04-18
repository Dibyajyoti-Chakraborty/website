# Research Website for GitHub Pages

This repository contains a static research website that can be pushed directly to GitHub and hosted with GitHub Pages. It uses the papers from the Google Scholar profile below as the source for the project archive:

- `https://scholar.google.com/citations?user=dQKZrPQAAAAJ&hl=en`

## What is included

- A polished one-page research website in [index.html](/Users/dvc5931/Documents/website/index.html)
- A linked CV placeholder page in [cv/index.html](/Users/dvc5931/Documents/website/cv/index.html)
- Search and filter behavior in [script.js](/Users/dvc5931/Documents/website/script.js)
- Styling for desktop and mobile in [styles.css](/Users/dvc5931/Documents/website/styles.css)
- Small GitHub Pages-friendly assets in [assets](/Users/dvc5931/Documents/website/assets)

## Quick publish steps

1. Create a GitHub repository.
2. Push this folder to the repository root.
3. In GitHub, open `Settings > Pages`.
4. Set the source to `Deploy from a branch`.
5. Choose your main branch and the `/ (root)` folder.
6. Save the settings and wait for GitHub Pages to publish the site.

If the repository is named `your-username.github.io`, the site will publish at the root domain. If it is a normal project repository, GitHub Pages will publish it under a repository path.

## Easy customizations

- Replace the placeholder name, bio, and follow links in `index.html`.
- Replace the CV placeholder page with your actual PDF or resume page.
- Replace each project&rsquo;s teaser image placeholder and video placeholder with real media.
- Update the project summaries if you want more detailed narratives for each paper.

## Notes

- The site is static and does not require a build step.
- Relative links are used so it works both at the root of `github.io` and inside a project subdirectory.
- The publication archive on the page is based on the visible paper list fetched from the provided Scholar profile on April 14, 2026.
