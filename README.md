# Quick Update Desktop website

The official product landing page for Quick Update Desktop. It uses the Next.js App Router, TypeScript and Tailwind CSS. Next.js exports the production site to `out/`, including the favicon, Open Graph image, robots.txt and sitemap. The site uses server-rendered components, native anchor navigation and native disclosure controls for FAQs and installation guidance.

## Local development

Use Node.js 24 and npm.

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck` and `npm run build` to verify changes. Serve `out/` with an HTTP static file server to check the production export.

## Product screenshots

Add four approved, optimized WebP captures under `public/screenshots/`.

| File | Desktop workspace |
| --- | --- |
| `developer-capture.webp` | Developer Mode capture workspace |
| `developer-prompt.webp` | Developer Mode prompt workspace |
| `qa-general-capture.webp` | QA / General Mode capture workspace |
| `qa-general-prompt.webp` | QA / General Mode prompt workspace |

Capture the actual app using demonstration content approved for public use. Preserve the original aspect ratios and keep interface text legible. In `lib/content.ts`, replace each matching `image: null` with an object containing the corresponding `/screenshots/…` path as `src` and a descriptive `alt`. The showcase displays a labeled placeholder for each missing capture.

## Cloudflare Pages deployment

After owner approval, push the website branch. In the Cloudflare dashboard, open **Workers & Pages**, create a Pages project, and import the separate website repository from GitHub.

| Setting | Value |
| --- | --- |
| GitHub repository | `SithikaWeerasinghe/quick-update-website` |
| Framework preset | Next.js (Static HTML Export) |
| Root directory | Repository root |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Build environment | Set `NODE_VERSION=24.13.1` in Preview and Production |

Enable a preview deployment for `feat/website-v1`. Check the mobile and desktop layouts, navigation, images and the **Coming soon** download state on the preview URL. Merge the reviewed branch to `main` to build the production deployment.

[Cloudflare Pages static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) and [build image settings](https://developers.cloudflare.com/pages/configuration/build-image/)

## Connect the subdomain

1. In the website's Pages project, open **Custom domains**, select **Set up a custom domain**, and enter `quickupdate.sithikaweerasinghe.com`.
2. Confirm the proposed `quickupdate` subdomain record in the existing Cloudflare zone. This setup uses only the product subdomain.
3. Wait for the custom domain to become active. Verify the homepage over HTTPS, its canonical URL and Open Graph image, `/robots.txt`, `/sitemap.xml` and the disabled download state.

[Cloudflare Pages custom domain guide](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## Activate the Windows download

1. Obtain owner approval after security review, licensing review and testing of the exact installer. Use the final installer and its official GitHub Release in the confirmed desktop repository.
2. In `lib/release.ts`, set `status` to `approved`. Fill in the approved version, platform, exact installer filename, file size in bytes, SHA-256 checksum, tagged GitHub release page URL, direct GitHub asset URL and code-signing status. Use the same release tag in both URLs. The static build rejects incomplete metadata and mismatched or unofficial URLs.
3. On a local preview, check that both Windows download buttons target the exact release asset, release notes open the matching tagged release, and all displayed metadata matches the installer. Use `Get-FileHash -Algorithm SHA256` on the final release file and compare it with the configured checksum.
4. Run the checks again and publish the website update through the Cloudflare Pages workflow. To suspend the download in a later update, restore the `on-hold` configuration with metadata fields set to `null` and redeploy.

The footer links to the public Quick Update Desktop GitHub repository and the supplied portfolio. Add a LinkedIn link when the owner supplies its URL.
