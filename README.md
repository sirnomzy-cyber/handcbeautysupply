# H&C Beauty Supply
Static site. No build step.

## Deploy
1. Extract the ZIP and open the `beauty-store` folder.
2. On GitHub choose New repository and create it.
3. Choose "uploading an existing file", drag in the **contents** of `beauty-store` (index.html at the top level), then Commit.
4. On Vercel choose Add New > Project and import the repository.
5. Framework Preset: Other. Build Command: blank. Output Directory: `.`
6. Deploy.
7. To update, edit or re-upload files on GitHub and commit. Vercel redeploys automatically.

## Before launch
- Products, brands, prices: `assets/js/products.js` (all are samples). Currency is USD.
- Images are placeholder artwork in `assets/images/`. Add your photos and update the paths (hero and About paths are in those HTML files).
- Fill every [bracketed] item; replace social links, announcement and sample reviews.
- Set `og:image` to a full https URL once you have a domain.
- Header and footer are repeated in each HTML page; change them in all pages.

## Needs an external service
Payments/checkout, contact form delivery, newsletter sign-up, customer accounts, inventory. Cart and wishlist are saved only in the visitor's browser. Fonts load from Google Fonts.

## Store page
Set `STORE_ADDRESS` at the end of `assets/js/app.js` to show the map and directions. Edit the bracketed address, hours and visit details in `store.html`.

## Clean URLs
`vercel.json` sets `cleanUrls`, so pages load at `/shop`, `/about` and so on. Links no longer end in .html, so double-clicking a file will not navigate between pages. Preview on Vercel (`vercel dev` also works).
