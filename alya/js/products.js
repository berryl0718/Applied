/*
 * ♡ EDIT YOUR SHOP HERE ♡
 *
 * shopeeUrl: paste your Shopee shop link once it's open,
 *            e.g. "https://shopee.com.my/your_shop_name".
 *            While it's empty, buttons show "opening soon".
 * socials:   your Instagram / TikTok links (leave "" to hide).
 *
 * products:  one entry per item.
 *   type   : "sticker" | "tote" | "tshirt" | "plush"  (decides the mockup shape)
 *   image  : a picture in the images/ folder
 *   price  : kept for your own notes; prices are NOT shown on the website
 *   link   : this product's own Shopee link (optional; falls back to shopeeUrl)
 *   status : "available" | "soon"
 *   badge  : small label like "new" or "bestseller" (optional)
 *
 * The prices below are SAMPLES (not shown on the site).
 */
window.ALYA_SHOP = {
  shopeeUrl: "",
  socials: {
    instagram: "",
    tiktok: ""
  },
  products: [
    {
      name: "Calm Blue Day sticker",
      type: "sticker",
      image: "images/crop-calm.webp",
      price: "RM 4.90",
      description: "Glossy die-cut sticker of Alya with her blue tumbler.",
      status: "available",
      badge: "new"
    },
    {
      name: "Little Treat Day sticker",
      type: "sticker",
      image: "images/crop-shopping.webp",
      price: "RM 4.90",
      description: "Alya on a happy shopping trip, sparkly eyes and all.",
      status: "available"
    },
    {
      name: "Reading Nook sticker",
      type: "sticker",
      image: "images/crop-reading.webp",
      price: "RM 4.90",
      description: "Alya curled up with her pink polka-dot book.",
      status: "available"
    },
    {
      name: "Sleepy Kitty sticker",
      type: "sticker",
      image: "images/crop-kitty.webp",
      price: "RM 3.90",
      description: "Alya's calico friend, dreaming about fish.",
      status: "available"
    },
    {
      name: "Cozy Reading tote bag",
      type: "tote",
      image: "images/crop-reading.webp",
      price: "RM 35.00",
      description: "Soft canvas tote, roomy enough for books and snacks.",
      status: "available",
      badge: "bestseller"
    },
    {
      name: "Little Treat tote bag",
      type: "tote",
      image: "images/crop-shopping.webp",
      price: "RM 35.00",
      description: "For your own little shopping trips.",
      status: "available"
    },
    {
      name: "Calm Blue Day t-shirt",
      type: "tshirt",
      image: "images/crop-calm.webp",
      price: "RM 49.00",
      description: "Comfy cotton tee in white, with Alya on the front.",
      status: "available"
    },
    {
      name: "Little Treat t-shirt",
      type: "tshirt",
      image: "images/crop-shopping.webp",
      price: "RM 49.00",
      description: "Soft cotton tee for slow weekend outings.",
      status: "available"
    },
    {
      name: "Alya plushie",
      type: "plush",
      image: "images/crop-reading.webp",
      price: "",
      description: "A huggable Alya is being dreamed up. Stay tuned!",
      status: "soon"
    }
  ]
};
