# YIGHT Life Guides — website

Static marketing site for YIGHT Life Guides. Hosted free on GitHub Pages. No backend, no payment processor.

## Edit store links (the only file you normally touch)
Open `products.js`:
- `stores` = main store pages (shown in "Where to buy").
- Each product's `links` = that product's page on each store.
- Paste only links you have opened and confirmed. Empty `""` = hidden.
- `payhip` is the primary "Buy now" button. Other stores show as "Also on".

## Add real logo and covers
Upload to `assets/` then set the path in `products.js`:
- Logo: `assets/logo.png` → `logo: "assets/logo.png"`
- Covers: `assets/covers/money.jpg` etc. → `cover: "assets/covers/money.jpg"`
Until then a branded placeholder cover is shown.

## Go live
Settings → Pages → Source: Deploy from a branch → `main` / root → Save.
URL: https://coachtremayneo7.github.io/yight-life-guides/
