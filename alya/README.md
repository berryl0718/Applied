# ♡ Alya website

A soft, white-and-pink website for **Alya**, the shop for her stickers, tote bags,
t-shirts and (soon) plushies. Customers order through Shopee.

It's a plain website (HTML, CSS and a little JavaScript), so there is nothing to install or build.

## What's on the page

- **Hero**: "Hi, I'm Alya" with the reading-nook drawing
- **Meet Alya**: who she is and what she loves
- **Alya's moods**: your three drawings as polaroids (tap one to see it bigger)
- **Shop**: product cards with filters (Stickers, Tote bags, T-shirts, Plushies) and a "Buy on Shopee" button on each
- **How to order**: three simple steps
- **Rest corner**: a "breathe with Alya" circle and a button that shows random comforting notes

## Editing your shop

Everything you'll change often is in **`js/products.js`**:

- `shopeeUrl`: paste your Shopee shop link once it's open. Until then, the buttons say *"opening soon"*.
- `socials`: your Instagram and TikTok links. A link left empty is hidden.
- `products`: the name, price, description and picture of each product. The prices there now are **samples**.
  - `type` decides the mockup shape: `sticker`, `tote`, `tshirt` or `plush`.
  - `status: "soon"` shows a "coming soon" ribbon instead of a buy button.
  - `link` is optional: a Shopee link to that exact product.

To use real product photos, put them in `images/` and set `image` to their file name.

## Putting it online for free

### Option A: Vercel (recommended, you already use it)
1. Go to vercel.com → **Add New… → Project** → import the `applied` repository.
2. Under **Root Directory**, click **Edit** and choose **`alya`**.
3. Framework preset: **Other**. Leave the build settings empty, then click **Deploy**.
4. You get a free link like `alya-xxxx.vercel.app`. In **Settings → Domains** you can rename it, e.g. `alya-shop.vercel.app`.

Vercel publishes from the `main` branch. After the `alya` folder is merged into `main`,
every change you push is published automatically.

### Option B: Netlify Drop (no account setup needed)
1. Download the `alya` folder to your computer.
2. Open app.netlify.com/drop and drag the folder onto the page.
3. You get a free link right away. Sign up (free) to keep it and rename it.

## Preview on your computer
Open `index.html` in your browser, or run `python3 -m http.server` inside this folder and visit http://localhost:8000.
