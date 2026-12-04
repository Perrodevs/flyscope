# GitHub Pages

The Vite base path is `/flyscope/`. Section and atlas links use URL fragments so a direct link to a selected region works on a static host. This beta is prepared for visual approval. The workflow has only a manual trigger.

1. Review the local production preview. After the owner approves public visibility and deployment, use the approved commit on `main`.
2. Run `npm ci`, `npm run build` and `npm test`. Inspect the final build with the locally installed poshoDEV Privacy Guard. Keep private audit output outside the repository.
3. In GitHub, enable the approved public visibility and choose **Settings → Pages → Source → GitHub Actions**. Run **Deploy approved FlyScope build** on the verified revision. It installs locked dependencies, builds the static assets, uploads `dist/` and deploys a Pages artifact.
4. Verify the deployment in an unauthenticated browser. Check [the expected project URL](https://perrodevs.github.io/flyscope/) and a direct link to [the central complex](https://perrodevs.github.io/flyscope/#explorer/central). Check anatomy, gallery images, language switching and the locally hosted credits.
5. A GitHub prerelease is a separate publishing action. For an authorized prerelease, use the existing personal Privacy Guard publish flow with the existing remote tag, notes and all final attachments.

GitHub documents the build and deployment jobs in [Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
