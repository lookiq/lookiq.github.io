/**
 * LOOKIQ - Global Configuration & Product Catalog
 * Tailored for USA Amazon Associates Market
 */

const LOOKIQ_CONFIG = {
  brandName: "LOOKIQ",
  tagline: "Smart Fashion Finds | Curated for You",
  // Amazon Associates Tracking IDs — split by site section (2026-12-01)
  amazonAffiliateTags: {
    guides: "lookiqguides-20",
    pdp: "lookiqpdp-20",
    main: "lookiqmain-20"
  },
  currency: "$",
  marketRegion: "US",
  amazonBaseUrl: "https://www.amazon.com/dp/"
};

/**
 * Pick the Amazon Associates Tracking ID for the page the visitor is on:
 * guide pages -> lookiqguides-20, product pages + shop + top-sellers -> lookiqpdp-20,
 * every other page -> lookiqmain-20.
 */
function getAffiliateTag() {
  const path = window.location.pathname;
  if (path.includes("/guides/")) return LOOKIQ_CONFIG.amazonAffiliateTags.guides;
  if (path.includes("/products/") || /\/(shop|top-sellers)(\.html)?$/.test(path)) return LOOKIQ_CONFIG.amazonAffiliateTags.pdp;
  return LOOKIQ_CONFIG.amazonAffiliateTags.main;
}

/**
 * Helper to build an Amazon Affiliate Link
 */
function getAffiliateLink(asin, fallbackUrl) {
  if (asin) {
    return `https://www.amazon.com/dp/${asin}/?tag=${getAffiliateTag()}&linkCode=ogi&th=1&psc=1`;
  }
  return fallbackUrl || `https://www.amazon.com/?tag=${getAffiliateTag()}`;
}

/**
 * Curated US Amazon Fashion Products Catalog
 */
const PRODUCTS = [
  {
    id: "carfia-square-polarized-sunglasses-women",
    asin: "B0D1FX3TKV",
    title: "CARFIA Square Polarized Sunglasses for Women — Multicolor Tortoise",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 35.00,
    rating: 4.6,
    reviewsCount: 1958,
    image: "assets/products/carfia-square-polarized-sunglasses-women.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D1FX3TKV"
  },
  {
    id: "zeagoo-black-satin-midi-skirt-high-waist",
    asin: "B0BRCHFG9J",
    title: "Zeagoo Black Satin Midi Skirt — High-Waist, Fluid A-Line",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 19.99,
    rating: 4.2,
    reviewsCount: 155,
    image: "assets/products/zeagoo-black-satin-midi-skirt-high-waist.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BRCHFG9J"
  },
  {
    id: "baublebar-blythe-birthstone-pendant-necklace",
    asin: "B0DLPZ31K4",
    title: "BaubleBar Blythe Birthstone Pendant Necklace — Gold Paperclip Chain, August",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 42.00,
    rating: 4.2,
    reviewsCount: 51,
    image: "assets/products/baublebar-blythe-birthstone-pendant-necklace.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DLPZ31K4"
  },
  {
    id: "wolfant-womens-leather-belt-tan-gold-buckle",
    asin: "B0D73L29YJ",
    title: "WOLFANT Women's Leather Belt — Tan Full-Grain with Gold Buckle",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 29.98,
    rating: 4.7,
    reviewsCount: 4920,
    image: "assets/products/wolfant-womens-leather-belt-tan-gold-buckle.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D73L29YJ"
  },
  {
    id: "belle-poque-black-midi-skirt-bow-belt",
    asin: "B07CPN8955",
    title: "Belle Poque Black High-Waist Midi Skirt — A-Line with Bow Tie Belt",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 27.99,
    rating: 4.3,
    reviewsCount: 287,
    image: "assets/products/belle-poque-black-midi-skirt-bow-belt.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B07CPN8955"
  },
  {
    id: "andantino-mulberry-silk-scarf-geometric",
    asin: "B07V3KXMGP",
    title: "ANDANTINO Mulberry Silk Scarf — Navy/Coral Geometric 35\" Square",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 29.99,
    rating: 4.6,
    reviewsCount: 2645,
    image: "assets/products/andantino-mulberry-silk-scarf-geometric.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B07V3KXMGP"
  },
  {
    id: "project-cloud-womens-platform-sneakers-light-blue",
    asin: "B0D5RM3J3X",
    title: "PROJECT CLOUD Women's Platform Sneakers — Light Blue/White Retro Lace-Up",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 42.65,
    rating: 4.4,
    reviewsCount: 3417,
    image: "assets/products/project-cloud-womens-platform-sneakers-light-blue.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D5RM3J3X"
  },
  {
    id: "xuoaz-western-cowboy-hat-black",
    asin: "B0HKVN689L",
    title: "XuoAz Western Cowboy Hat — Black Felt Fedora with Buckle Band",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 23.98,
    rating: 4.6,
    reviewsCount: 329,
    image: "assets/products/xuoaz-western-cowboy-hat-black.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0HKVN689L"
  },
  {
    id: "dr-martens-embury-chelsea-boot-black",
    asin: "B082VYK5F2",
    title: "Dr. Martens Unisex Embury Chelsea Boot — Black Wyoming Leather",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 140.00,
    rating: 4.5,
    reviewsCount: 39,
    image: "assets/products/dr-martens-embury-chelsea-boot-black.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B082VYK5F2"
  },
  {
    id: "adidas-womens-grand-court-lo-sneakers",
    asin: "B0DK7RK7L1",
    title: "adidas Women's Grand Court Lo Sneakers — White/Black/Gum Low-Profile Classic",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 53.95,
    originalPrice: 75.00,
    rating: 4.4,
    reviewsCount: 1176,
    image: "assets/products/adidas-womens-grand-court-lo-sneakers.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DK7RK7L1"
  },
  {
    id: "adidas-womens-vl-court-3-sneakers",
    asin: "B0CKMQ5625",
    title: "adidas Women's VL Court 3.0 Sneakers — Preloved Brown/Chalk White/Gum",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 78.18,
    rating: 4.5,
    reviewsCount: 10426,
    image: "assets/products/adidas-womens-vl-court-3-sneakers.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CKMQ5625"
  },
  {
    id: "striped-trim-long-sleeve-tunic-top",
    asin: "B0H4KJM339",
    title: "Striped Trim Long Sleeve Tunic Top for Women, Fall Business Casual",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 24.99,
    rating: 4.4,
    reviewsCount: 455,
    image: "assets/products/striped-trim-long-sleeve-tunic-top.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H4KJM339"
  },
  {
    id: "joypeak-black-lace-corset-top",
    asin: "B0FC31WQF8",
    title: "JoyPeak Black Lace Corset Top, Overbust Brocade Bustier",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 29.99,
    rating: 4.4,
    reviewsCount: 18569,
    image: "assets/products/joypeak-black-lace-corset-top.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FC31WQF8"
  },
  {
    id: "wander-agio-warm-blanket-scarf",
    asin: "B07W9JN7RL",
    title: "Wander Agio Warm Blanket Scarf \u2014 Plaid Winter Shawl Wrap",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 7.99,
    rating: 4.5,
    reviewsCount: 2968,
    image: "assets/products/wander-agio-warm-blanket-scarf.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B07W9JN7RL"
  },
  {
    id: "luvamia-corduroy-skirt",
    asin: "B0F9NCV4M1",
    title: "luvamia Corduroy Skirt \u2014 High-Waisted Wine Red Fall Skirt",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 29.99,
    originalPrice: 36.99,
    rating: 4.4,
    reviewsCount: 207,
    image: "assets/products/luvamia-corduroy-skirt.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0F9NCV4M1"
  },
  {
    id: "idealsanxun-plaid-wool-long-skirt",
    asin: "B07HRKH7ZW",
    title: "IDEALSANXUN Plaid Wool Skirt \u2014 A-Line Pleated Tartan Long Skirt",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 36.98,
    originalPrice: 42.98,
    rating: 4.2,
    reviewsCount: 9848,
    image: "assets/products/idealsanxun-plaid-wool-long-skirt.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B07HRKH7ZW"
  },
  {
    id: "kendra-scott-ari-heart-pendant-necklace",
    asin: "B08FGZHW3C",
    title: "Kendra Scott Ari Heart Pendant Necklace, 14K Gold-Plated, Rose Quartz",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 45.00,
    originalPrice: 60.00,
    rating: 4.6,
    reviewsCount: 5216,
    image: "assets/products/kendra-scott-ari-heart-pendant.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B08FGZHW3C"
  },
  {
    id: "levis-womens-318-shaping-wide-leg-jeans",
    asin: "B0DJWPGRYD",
    title: "Levi's Women's 318 Shaping Wide-Leg Jeans, Darkest Sky",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 69.50,
    rating: 4.3,
    reviewsCount: 1984,
    image: "assets/products/levis-womens-318-shaping-wide-leg-jeans.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DJWPGRYD"
  },
  {
    id: "sojos-retro-aviator-sunglasses",
    asin: "B0CHS15JXY",
    title: "SOJOS Retro Aviator Sunglasses for Women, Square Polarized 90s Shades",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 15.99,
    rating: 4.5,
    reviewsCount: 357,
    image: "assets/products/sojos-retro-aviator-sunglasses.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CHS15JXY"
  },
  {
    id: "womengifts-layered-gold-necklaces",
    asin: "B0FFTH89XT",
    title: "WomenGifts Layered Gold Necklaces for Women, Cuban Chain Choker Set",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 11.99,
    rating: 4.5,
    reviewsCount: 361,
    image: "assets/products/womengifts-layered-gold-necklaces.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FFTH89XT"
  },
  {
    id: "panshi-3-pairs-gold-hoop-earrings-set",
    asin: "B0D172FC5V",
    title: "3 Pairs Gold Hoop Earrings Set for Women — Trendy Chunky Small Huggie ",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 8.99,
    rating: 4.2,
    reviewsCount: 1046,
    image: "assets/products/panshi-3-pairs-gold-hoop-earrings-set.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D172FC5V"
  },
  {
    id: "athlefit-womens-slip-on-chelsea-ankle-boots",
    asin: "B0B2XY9WGQ",
    title: "Athlefit Women's Slip On Chelsea Ankle Boots Beige — Fall Short Bootie",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 40.99,
    originalPrice: 80.99,
    rating: 4.5,
    reviewsCount: 5291,
    image: "assets/products/athlefit-womens-slip-on-chelsea-ankle-boots.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0B2XY9WGQ"
  },
  {
    id: "trendy-queen-oversized-henley-collar-sweatshirt",
    asin: "B0GZ48K8D3",
    title: "Trendy Queen Womens Oversized Sweatshirts with Snap Button Henley Collar — Light Heather Grey",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 35.99,
    rating: 4.3,
    reviewsCount: 2357,
    image: "assets/products/trendy-queen-oversized-henley-collar-sweatshirt.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0GZ48K8D3"
  },
  {
    id: "trendy-queen-womens-oversized-sweatshirt",
    asin: "B0GZ3W9XFS",
    title: "Trendy Queen Womens Oversized Sweatshirts with Snap Button Henley Collar — Black",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 35.99,
    rating: 4.4,
    reviewsCount: 2350,
    image: "assets/products/trendy-queen-womens-oversized-sweatshirt.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0GZ3W9XFS"
  },
  {
    id: "gacimy-chunky-hoop-earrings-for-women-14",
    asin: "B097SD325T",
    title: "Gacimy Chunky Hoop Earrings for Women 14K Gold Plated, 925 Sterling Si",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 13.95,
    rating: 4.4,
    reviewsCount: 265,
    image: "assets/products/gacimy-chunky-hoop-earrings-for-women-14.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B097SD325T"
  },
  {
    id: "zeagoo-womens-long-sleeve-tops-black-sco",
    asin: "B0GZVWLXX9",
    title: "Zeagoo Women's Long Sleeve Top — Black Scoop Neck, Dressy Casual",
    category: "women",
    subCategory: "Tops & Blouses",
    badge: "Trending Pick",
    price: 19.99,
    rating: 4.3,
    reviewsCount: 2334,
    image: "assets/products/zeagoo-womens-long-sleeve-tops-black-sco.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0GZVWLXX9"
  },
  {
    id: "cushionaire-hippy-womens-platform-ankle",
    asin: "B0BMJR8VF6",
    title: "CUSHIONAIRE Hippy Women's Platform Ankle Boots – Genuine Suede, Faux F",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 42.99,
    rating: 4.5,
    reviewsCount: 722,
    image: "assets/products/cushionaire-hippy-womens-platform-ankle.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BMJR8VF6"
  },
  {
    id: "silver-fashions-lambskin-leather-jacket",
    asin: "B0CQFVGGFV",
    title: "SILVER FASHIONS Lambskin Leather Jacket Women, Long Sleeve Button Fron",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 159.98,
    rating: 4.4,
    reviewsCount: 60,
    image: "assets/products/silver-fashions-lambskin-leather-jacket.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CQFVGGFV"
  },
  {
    id: "chouyatou-womens-winter-double-breasted",
    asin: "B0DFXNPWL3",
    title: "chouyatou Women's Winter Double Breasted Wool Coat Long Sleeve Notch L",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 62.99,
    rating: 4.4,
    reviewsCount: 114,
    image: "assets/products/chouyatou-womens-winter-double-breasted.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DFXNPWL3"
  },
  {
    id: "pavoi-19mm-gold-hoop-earrings",
    asin: "B0BKNPPSDL",
    title: "PAVOI Hoop Earrings for Women, 925 Silver, Yellow Gold, Size 19 Millim",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 14.95,
    rating: 4.1,
    reviewsCount: 1620,
    image: "assets/products/pavoi-19mm-gold-hoop-earrings.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BKNPPSDL"
  },
  {
    id: "pinspark-full-zip-lounge-set",
    asin: "B0H39B9HZG",
    title: "PINSPARK Lounge Sets for Women Full Zip Top and Drawstring Wide Leg Pa",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 46.99,
    rating: 4.3,
    reviewsCount: 204,
    image: "assets/products/pinspark-full-zip-lounge-set.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H39B9HZG"
  },
  {
    id: "prettygarden-womens-winter-cropped-faux",
    asin: "B0FCLM19GT",
    title: "PRETTYGARDEN Women's Winter Cropped Faux Fur Coat, Taupe",
    category: "women",
    subCategory: "Outerwear",
    badge: "Trending Pick",
    price: 50.99,
    rating: 4.5,
    reviewsCount: 848,
    image: "assets/products/prettygarden-womens-winter-cropped-faux.webp",
    tags: ["Faux Fur", "Cropped Coat", "Winter Style", "Quiet Luxury"],
    shortDesc: "A plush shaggy faux fur coat in warm taupe with a cropped, open-front silhouette. Fluffy and smooth with two side pockets — an instant quiet-luxury layer over dresses, knits and denim.",
    features: [
      "Premium shaggy faux fur — fluffy, smooth and warm in cold weather",
      "Cropped open-front design with long sleeves and crew neckline",
      "Two side pockets for essentials or warming hands",
      "Sizes S (US 4-6) through XXL (US 20)"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FCLM19GT"
  },
  {
    id: "dokotoo-winter-coats-for-women-jackets-f",
    asin: "B0D62RMJ3T",
    title: "Dokotoo Women's Plaid Flannel Shacket Jacket, Oversized",
    category: "women",
    subCategory: "Outerwear",
    badge: "Trending Pick",
    price: 54.99,
    rating: 4.5,
    reviewsCount: 242,
    image: "assets/products/dokotoo-winter-coats-for-women-jackets-f.webp",
    tags: ["Plaid Flannel", "Shacket", "Fall Layering", "Oversized"],
    shortDesc: "An oversized plaid flannel shacket in warm beige tones with a cozy fleece-lined collar, chest flap pocket and button cuffs. Wear it open as a jacket or buttoned as a shirt.",
    features: [
      "Soft flannel with good warmth retention and a comfortable feel",
      "Plaid print, chest flap pocket and single-button cuffs",
      "Oversized fit with drop shoulders for easy layering",
      "Wear open as a jacket or closed as a shirt"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D62RMJ3T"
  },
  {
    id: "lillusory-oversized-cardigan-sweaters-fo",
    asin: "B0CCNT3N2F",
    title: "LILLUSORY Oversized Chunky Knit Cardigan Sweater with Pockets",
    category: "women",
    subCategory: "Knitwear & Sweaters",
    badge: "Trending Pick",
    price: 24.99,
    originalPrice: 41.99,
    rating: 4.4,
    reviewsCount: 2694,
    image: "assets/products/lillusory-oversized-cardigan-sweaters-fo.webp",
    tags: ["Chunky Knit", "Oversized Cardigan", "Fall Style", "Cozy"],
    shortDesc: "A chunky-knit oversized cardigan in rich taupe with a slouchy open front and roomy patch pockets. Soft and breathable yet warm — the layer your fall outfits have been missing.",
    features: [
      "Premium soft knit — cozy, skin-friendly, never bulky",
      "Oversized slouchy fit with drop shoulders",
      "Two roomy patch pockets",
      "Hand wash or dry clean to keep the knit texture rich"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CCNT3N2F"
  },
  {
    id: "letsjoli-jelly-bras-for-women-no-underwi",
    asin: "B0F6V98C31",
    title: "LetsJoli Jelly Wireless Support Bra, Seamless Full Coverage",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Trending Pick",
    price: 23.99,
    rating: 4.1,
    reviewsCount: 25188,
    image: "assets/products/letsjoli-jelly-bras-for-women-no-underwi.webp",
    tags: ["Wireless Bra", "Seamless", "Full Coverage", "Comfort"],
    shortDesc: "A buttery-soft seamless wireless bra with a 4-layer jelly band support system for lift without underwire. Full coverage, back-smoothing, and made for fuller figures in sizes S to 5XL.",
    features: [
      "360° jelly band support — lift and bounce control, zero underwire",
      "Higher side wings and wider straps for fuller figures",
      "Back-smoothing fit with 5 hook rows plus a free extender",
      "Buttery 4-way stretch fabric, breathable all day"
    ],
    amazonLink: "https://www.amazon.com/dp/B0F6V98C31"
  },
  {
    id: "bali-womens-comfort-revolution-wireless",
    asin: "B07NQ15M7B",
    title: "Bali Comfort Revolution Wireless Bra, ComfortFlex Full Coverage",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Trending Pick",
    price: 21.99,
    originalPrice: 50.00,
    rating: 4.1,
    reviewsCount: 25431,
    image: "assets/products/bali-womens-comfort-revolution-wireless.webp",
    tags: ["Wireless Bra", "ComfortFlex", "Full Coverage", "Cooling"],
    shortDesc: "Bali's beloved Comfort Revolution wireless bra with ComfortFlex Fit four-way stretch that shapes to your body. Cool Comfort wicking fabric and full coverage — everyday support without a wire.",
    features: [
      "Wireless support — ComfortFlex Fit stretch shapes to your body",
      "Cool Comfort moisture-wicking fabric keeps you cool",
      "Full-coverage scoop neckline with wide straps",
      "Wide smoothing underband for a flexible, comfy fit"
    ],
    amazonLink: "https://www.amazon.com/dp/B07NQ15M7B"
  },
  {
    id: "oeak-wireless-jelly-bra-women-plus-size",
    asin: "B0GKFMQS9K",
    title: "OEAK Women's Wireless Jelly Bra, Plus Size Push Up Seamless Bra",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Trending Pick",
    price: 29.99,
    rating: 4.1,
    reviewsCount: 12577,
    image: "assets/products/oeak-wireless-jelly-bra-women-plus-size.webp",
    tags: ["Wireless Bra", "Jelly Bra", "Seamless", "Plus Size"],
    shortDesc: "The viral OEAK wireless jelly bra for women swaps underwire for a flexible jelly support band that lifts, shapes and smooths. Seamless, wide-strap comfort designed for fuller busts and all-day wear.",
    features: [
      "Jelly support band lifts and shapes — real support with zero underwire",
      "Seamless cups stay invisible under tees, knits and fitted dresses",
      "Wide comfort straps spread weight so shoulders never take the strain",
      "Designed for fuller busts, with smoothing sides and back coverage"
    ],
    amazonLink: "https://www.amazon.com/dp/B0GKFMQS9K"
  },
  {
    id: "cocomarts-scalloped-wireless-bra-women",
    asin: "B0FNMFCJ29",
    title: "COCOMARTS Jelly Bra for Women, Scalloped Wireless Push Up Seamless Bra",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Trending Pick",
    price: 24.99,
    rating: 4.2,
    reviewsCount: 6188,
    image: "assets/products/cocomarts-scalloped-wireless-bra-women.webp",
    tags: ["Wireless Bra", "Scalloped", "Seamless", "Jelly Bra"],
    shortDesc: "A scalloped wireless bra for women with seamless jelly-band support and gentle push-up shaping. COCOMARTS' wavy scalloped edges smooth the silhouette and add a quiet-luxury finish under any neckline.",
    features: [
      "Scalloped neckline and hem — a polished finish that peeks out prettily under V-necks",
      "Jelly support band lifts without underwire, padding bulk or digging",
      "Fully seamless cups disappear under fitted tops and dresses",
      "Adjustable straps for a personalised lift and fit"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FNMFCJ29"
  },
  {
    id: "trendy-queen-2-piece-lounge-set-women-fall",
    asin: "B0F9SW7V12",
    title: "Trendy Queen Women's 2 Piece Lounge Set, Fall Matching Set with Pockets",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Trending Pick",
    price: 39.99,
    rating: 4.2,
    reviewsCount: 3682,
    image: "assets/products/trendy-queen-2-piece-lounge-set-women-fall.webp",
    tags: ["Lounge Set", "Matching Set", "Wide Leg", "Fall Outfit"],
    shortDesc: "A polished 2 piece lounge set for women: a fitted side-ruched long-sleeve top with drawstring wide-leg pants that have real pockets. Trendy Queen's fall matching set works from sofa to airport.",
    features: [
      "Matching two-piece set — fitted ruched top plus wide-leg pants, zero outfit planning",
      "Side-ruched long-sleeve top skims the waist for a flattering, modern fit",
      "Drawstring waistband adjusts to you, from travel days to slow Sundays",
      "Real side pockets on the pants — phone, keys, boarding pass"
    ],
    amazonLink: "https://www.amazon.com/dp/B0F9SW7V12"
  },
  {
    id: "trendy-queen-long-sleeve-t-shirts-women",
    asin: "B0BW8ZFMDJ",
    title: "Trendy Queen Women's Long Sleeve T-Shirt, Slim Fit Fall Basic Tee",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Trending Pick",
    price: 14.99,
    rating: 4.4,
    reviewsCount: 8235,
    image: "assets/products/trendy-queen-long-sleeve-t-shirts-women.webp",
    tags: ["Long Sleeve Tee", "Basic Tee", "Slim Fit", "Fall Layering"],
    shortDesc: "The layering hero of fall: Trendy Queen's slim-fit long sleeve t shirts for women in a soft, stretchy crewneck knit. Clean enough to wear solo, smooth enough to disappear under blazers and coats.",
    features: [
      "Slim, body-skimming fit that tucks cleanly into jeans and trousers",
      "Classic crewneck — the most layer-friendly neckline for fall",
      "Soft stretch knit keeps its shape wash after wash",
      "Long sleeves with clean cuffs that sit right under coats and blazers"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BW8ZFMDJ"
  },
  {
    id: "amazon-essentials-slim-fit-tank-tops-women",
    asin: "B0775Q1K93",
    title: "Amazon Essentials Women's Slim Fit Ribbed Tank Top, Pack of 2",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Trending Pick",
    price: 12.00,
    rating: 4.6,
    reviewsCount: 79068,
    image: "assets/products/amazon-essentials-slim-fit-tank-tops-women.webp",
    tags: ["Tank Top", "Ribbed", "2-Pack", "Capsule Basic"],
    shortDesc: "The internet's favourite basic: slim fit tank tops for women in a fine ribbed knit, sold as a value 2-pack by Amazon Essentials. Scoop neck, smooth straps, endless layering mileage — 79,068 ratings strong.",
    features: [
      "Value 2-pack — two capsule staples in one order",
      "Fine ribbed knit adds texture while staying smooth under layers",
      "Scoop neckline and wide straps that cover bra straps cleanly",
      "Slim fit that tucks into high-rise denim without bulk"
    ],
    amazonLink: "https://www.amazon.com/dp/B0775Q1K93"
  },
  {
    id: "cozywow-opaque-tights-women-80-den",
    asin: "B01LXJZAOR",
    title: "CozyWow Women's 80 Den Opaque Footed Tights, High Waisted",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Trending Pick",
    price: 7.99,
    rating: 4.5,
    reviewsCount: 15911,
    image: "assets/products/cozywow-opaque-tights-women-80-den.webp",
    tags: ["Tights", "80 Den", "Opaque", "Winter Essential"],
    shortDesc: "Winter's hardest-working layer: CozyWow opaque tights for women in a smooth 80 den knit with a stay-put high waistband and full footed coverage. The $7.99 essential under every dress and skirt this season.",
    features: [
      "80 den knit — genuinely opaque coverage, no show-through",
      "High, wide waistband stays flat and never rolls mid-day",
      "Full footed design layers cleanly into loafers, boots and heels",
      "Smooth matte finish that reads polished, never shiny"
    ],
    amazonLink: "https://www.amazon.com/dp/B01LXJZAOR"
  },
  {
    id: "tagoo-faux-leather-leggings-for-women",
    asin: "B07BKNQRC3",
    title: "Tagoo Faux Leather Leggings for Women, Black High Waist Fleece Lined",
    category: "women",
    subCategory: "Bottoms",
    badge: "Trending Pick",
    price: 39.99,
    rating: 4.1,
    reviewsCount: 16605,
    image: "assets/products/tagoo-faux-leather-leggings-for-women.webp",
    tags: ["Faux Leather", "Leggings", "Fleece Lined", "Winter Style"],
    shortDesc: "Glossy wet-look faux leather leggings with a thin fleece lining and a wide high-rise waistband. Four-way stretch, tummy control and a butt-lifting fit for an elevated everyday look.",
    features: [
      "Thin fleece lining with 4-way stretch — soft, comfy and non-see-through",
      "High waistband with tummy control for a slim, sculpted fit",
      "Butt-lifting design with a gusset crotch that moves with you",
      "Wet-look shine pairs with sweaters, blazers and festive outfits"
    ],
    amazonLink: "https://www.amazon.com/dp/B07BKNQRC3"
  },
  {
    id: "pisiqi-thermal-underwear-for-women-long-johns",
    asin: "B07HP5ZKR2",
    title: "PISIQI Thermal Underwear for Women Long Johns Set Base Layer",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Winter Warmth Essential",
    price: 15.72,
    rating: 4.6,
    reviewsCount: 14821,
    image: "assets/products/pisiqi-thermal-underwear-for-women-long-johns.jpg",
    tags: ["Thermal Underwear", "Winter Warmth", "Base Layer", "Fleece Lined"],
    shortDesc: "Ultra-soft fleece lined thermal top and bottom set that traps body heat without bulk. Breathable, moisture-wicking four-way stretch — the perfect base layer for skiing and cold days.",
    features: [
      "Ultra-soft fleece lining keeps you comfortably warm in cold weather",
      "Breathable moisture-wicking fabric keeps sweat away from skin",
      "Four-way stretch warmth without thick or heavy layers",
      "Lightweight, non-bulky fit layers easily under clothes or pajamas"
    ],
    amazonLink: "https://www.amazon.com/dp/B07HP5ZKR2"
  },
  {
    id: "the-sak-lucia-leather-crossbody-purse-z",
    asin: "B09Q91BJ7X",
    title: "The Sak Lucia Leather Crossbody Purse, Zipper Closure with Adjustable ",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 104.3,
    originalPrice: 149.0,
    rating: 4.4,
    reviewsCount: 318,
    image: "assets/products/the-sak-lucia-leather-crossbody-purse-z.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B09Q91BJ7X"
  },
  {
    id: "btfbm-wide-leg-dress-pants-women-busines",
    asin: "B0DN67RR2Z",
    title: "BTFBM Wide Leg Dress Pants Women Business Casual Outfits,Black,L",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 36.99,
    rating: 4.1,
    reviewsCount: 2643,
    image: "assets/products/btfbm-wide-leg-dress-pants-women-busines.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DN67RR2Z"
  },
  {
    id: "anrabess-women-long-sleeve-shirts-ribbed",
    asin: "B0CYZM5RSM",
    title: "ANRABESS Women Long Sleeve Shirts Ribbed Fitted Tops,Black,M",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 19.99,
    rating: 4.6,
    reviewsCount: 11975,
    image: "assets/products/anrabess-women-long-sleeve-shirts-ribbed.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CYZM5RSM"
  },
  {
    id: "fahsyee-faux-leather-jackets-for-women",
    asin: "B08GY37ZH8",
    title: "Fahsyee Faux Leather Jacket for Women, Black",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 49.99,
    rating: 4.4,
    reviewsCount: 2124,
    image: "assets/products/fahsyee-faux-leather-jackets-for-women.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B08GY37ZH8"
  },
  {
    id: "sinophant-high-waisted-leggings-with-poc",
    asin: "B0CKZ4ZWYG",
    title: "SINOPHANT High Waisted Leggings with Pockets, Full Length",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 9.99,
    rating: 4.4,
    reviewsCount: 5544,
    image: "assets/products/sinophant-high-waisted-leggings-with-poc.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CKZ4ZWYG"
  },
  {
    id: "everswe-womens-80-den-soft-opaque-tight",
    asin: "B07ZTD3JZH",
    title: "EVERSWE Women's 80 Den Soft Opaque Tights",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 7.5,
    rating: 4.5,
    reviewsCount: 21384,
    image: "assets/products/everswe-womens-80-den-soft-opaque-tight.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B07ZTD3JZH"
  },
  {
    id: "pickbeau-gold-large-hoop-earrings-for-wo",
    asin: "B0BVM1VF9P",
    title: "PICKBEAU Gold Large Hoop Earrings for Women 14K Real Gold Plated Hoops",
    category: "Jewelry",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 9.99,
    rating: 4.6,
    reviewsCount: 2735,
    image: "assets/products/pickbeau-gold-large-hoop-earrings-for-wo.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BVM1VF9P"
  },
  {
    id: "prettygarden-womens-short-cardigan-swea",
    asin: "B0B8D3P9YW",
    title: "PRETTYGARDEN Women's Short Cardigan Sweaters Fashion Clothing, Apricot",
    category: "Knitwear",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 29.98,
    rating: 4.4,
    reviewsCount: 4927,
    image: "assets/products/prettygarden-womens-short-cardigan-swea.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0B8D3P9YW"
  },
  {
    id: "coach-brooklyn-shoulder-bag-28-maple-h",
    asin: "B0CTWGZ6TT",
    title: "Coach Brooklyn Shoulder Bag 28, Maple",
    category: "Bag",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 295,
    rating: 4.5,
    reviewsCount: 967,
    image: "assets/products/coach-brooklyn-shoulder-bag-28-maple-h.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CTWGZ6TT"
  },
  {
    id: "prettygarden-batwing-long-sleeve-lightwe",
    asin: "B0GY4L7WLX",
    title: "PRETTYGARDEN Batwing Long Sleeve Lightweight Cardigan Sweaters for Wom",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 19.99,
    rating: 4.4,
    reviewsCount: 953,
    image: "assets/products/prettygarden-batwing-long-sleeve-lightwe.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0GY4L7WLX"
  },
  {
    id: "trendy-queen-womens-oversized-cable-kni",
    asin: "B0D9RPX853",
    title: "Trendy Queen Women's Oversized Cable Knit Sweaters 2026 Fall Outfits",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 36.99,
    rating: 4.4,
    reviewsCount: 5206,
    image: "assets/products/trendy-queen-womens-oversized-cable-kni.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D9RPX853"
  },
  {
    id: "orolay-chiione-women-trench-coat-long-do",
    asin: "B0GX5125V2",
    title: "Orolay CHIIONE Women Trench Coat Long Double Breasted Belted Rain Coat",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 94.99,
    rating: 4.6,
    reviewsCount: 809,
    image: "assets/products/orolay-chiione-women-trench-coat-long-do.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0GX5125V2"
  },
  {
    id: "suuksess-women-workout-romper-one-piece",
    asin: "B0F66J12H4",
    title: "SUUKSESS Women's Workout Romper One Piece",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 29.95,
    rating: 4.2,
    reviewsCount: 166,
    image: "assets/products/suuksess-women-workout-romper-one-piece.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0F66J12H4"
  },
  {
    id: "besteel-3pairs-14k-gold-plated-small-chu",
    asin: "B0D47LDXF7",
    title: "BESTEEL 3Pairs 14K Gold Plated Small Chunky Huggie Hoop Earrings for W",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 9.99,
    rating: 4.4,
    reviewsCount: 2484,
    image: "assets/products/besteel-3pairs-14k-gold-plated-small-chu.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D47LDXF7"
  },
  {
    id: "trendy-queen-womens-hoodies-oversized-sw",
    asin: "B0C65WCS8R",
    title: "Trendy Queen Womens Hoodies Oversized Sweatshirt Grey M",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 27.99,
    rating: 4.2,
    reviewsCount: 10764,
    image: "assets/products/trendy-queen-womens-hoodies-oversized-sw.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0C65WCS8R"
  },
  {
    id: "athlefit-womens-chelsea-boots-lug-sole",
    asin: "B0B2X92HDC",
    title: "Athlefit Women's Chelsea Boots Lug Sole Chunky Heel Ankle Booties",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 59.99,
    rating: 4.5,
    reviewsCount: 3986,
    image: "assets/products/athlefit-womens-chelsea-boots-lug-sole.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0B2X92HDC"
  },
  {
    id: "automet-womens-oversized-faux-leather-j",
    asin: "B0C9GRK8R4",
    title: "AUTOMET Women's Oversized Faux Leather Jacket for Fall and Winter",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 39.99,
    rating: 4.3,
    reviewsCount: 304,
    image: "assets/products/automet-womens-oversized-faux-leather-j.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0C9GRK8R4"
  },
  {
    id: "prettygarden-womens-long-sleeve-quarter",
    asin: "B0DL543BTK",
    title: "PRETTYGARDEN Womens Long Sleeve Quarter Zip Pullover Sweater(Grey,XL)",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 32.98,
    rating: 4.5,
    reviewsCount: 282,
    image: "assets/products/prettygarden-womens-long-sleeve-quarter.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DL543BTK"
  },
  {
    id: "corski-womens-flannel-shacket-jacket-pl",
    asin: "B0F9281M9D",
    title: "CORSKI Women's Flannel Shacket Jacket Plaid Button Down Long Sleeve Shirt",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 19.99,
    rating: 4.1,
    reviewsCount: 14302,
    image: "assets/products/corski-womens-flannel-shacket-jacket-pl.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0F9281M9D"
  },
  {
    id: "anrabess-sweater-dress-for-women-oversiz",
    asin: "B09C5GW935",
    title: "ANRABESS Sweater Dress for Women Oversized Cable Knit Fall Long Sleeve",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 25.99,
    rating: 4.2,
    reviewsCount: 899,
    image: "assets/products/anrabess-sweater-dress-for-women-oversiz.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B09C5GW935"
  },
  {
    id: "nuohemule-3-in-1-100-merino-wool-winter",
    asin: "B0DCVTTQMX",
    title: "NUOHEMULE 3 in 1 100% Merino Wool Winter Accessory Set, Hat Scarf Glov",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 75.99,
    rating: 4.7,
    reviewsCount: 22,
    image: "assets/products/nuohemule-3-in-1-100-merino-wool-winter.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DCVTTQMX"
  },
  {
    id: "moyuxi-8mm-tapered-design-thick-large-go",
    asin: "B0F4MC4L65",
    title: "MOYUXI 8mm Tapered Design Thick Large Gold Hoop Earrings for Women Hyp",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 13.99,
    rating: 4.6,
    reviewsCount: 830,
    image: "assets/products/moyuxi-8mm-tapered-design-thick-large-go.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0F4MC4L65"
  },
  {
    id: "lookiq-curated-s-zone-leather-mini-cross",
    asin: "B09VSDPLJZ",
    title: "S-ZONE Leather Mini Crossbody Tote Bag Satchel Handbags Shoulder Purse",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 69.99,
    rating: 4.5,
    reviewsCount: 394,
    image: "assets/products/lookiq-curated-s-zone-leather-mini-cross.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B09VSDPLJZ"
  },
  {
    id: "cashmere-wool-blend-wrap-for-women-pash",
    asin: "B0DDR7Q513",
    title: "Cashmere Wool Blend Wrap for Women, Pashmina Shawl Scarf Travel 78x27in",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 85.49,
    rating: 4.3,
    reviewsCount: 760,
    image: "assets/products/cashmere-wool-blend-wrap-for-women-pash.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DDR7Q513"
  },
  {
    id: "lillusory-cardigan-for-women-lightweight",
    asin: "B0FBGR7Z6K",
    title: "LILLUSORY Cardigan for Women Lightweight Cardigans Fall Fashion Outfit",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 42.99,
    rating: 4.1,
    reviewsCount: 625,
    image: "assets/products/lillusory-cardigan-for-women-lightweight.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FBGR7Z6K"
  },
  {
    id: "zesica-oversized-sweaters-for-women-2026",
    asin: "B0H4LSB2YC",
    title: "ZESICA Oversized Sweaters for Women 2026 Fall Trendy Pullover Tops Bur",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 49.99,
    rating: 4.6,
    reviewsCount: 427,
    image: "assets/products/zesica-oversized-sweaters-for-women-2026.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H4LSB2YC"
  },
  {
    id: "ongerek-14k-gold-earrings-for-women-ripp",
    asin: "B0F8W6S4DQ",
    title: "14K Gold Earrings for Women Ripple Line 14K Gold Hoop Earrings for Wom",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 55.99,
    rating: 4.2,
    reviewsCount: 35,
    image: "assets/pins/ongerek-14k-gold-earrings-for-women-ripp-pin.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0F8W6S4DQ"
  },
  {
    id: "sovesi-14k-gold-plated-hoop-earrings-for",
    asin: "B0GTYYM2VK",
    title: "sovesi 14K Gold Plated Hoop Earrings for Women Chunky Gold Hoops Small",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 12.34,
    rating: 4.2,
    reviewsCount: 97,
    image: "assets/pins/sovesi-14k-gold-plated-hoop-earrings-for-pin.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0GTYYM2VK"
  },
  {
    id: "silvora-10mm-14k-gold-plated-huggie-earr",
    asin: "B0H1C1FT2R",
    title: "Silvora 10MM 14K Gold Plated Huggie Earrings for Women, Small Gold Hoo",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 49.99,
    rating: 4.3,
    reviewsCount: 125,
    image: "assets/pins/silvora-10mm-14k-gold-plated-huggie-earr-pin.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H1C1FT2R"
  },
  {
    id: "trendy-queen-womens-off-shoulder-sweatsh",
    asin: "B0H4Z8K7NN",
    title: "Trendy Queen Womens Off Shoulder Sweatshirt Oversized Tops Y2k Outfits",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 23.99,
    rating: 4.0,
    reviewsCount: 39,
    image: "assets/pins/trendy-queen-womens-off-shoulder-sweatsh-pin.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H4Z8K7NN"
  },
  {
    id: "trendy-queen-womens-mock-neck-sweatshirt",
    asin: "B0C5RC6M9Y",
    title: "Trendy Queen Womens Mock Neck Sweatshirts Oversized Pullover Fall Outf",
    category: "women",
    subCategory: "Curated Finds",
    badge: "Trending Pick",
    price: 36.99,
    originalPrice: 47.99,
    rating: 4.1,
    reviewsCount: 3394,
    image: "assets/pins/trendy-queen-womens-mock-neck-sweatshirt-pin.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Curated Find"],
    shortDesc: "Curated Amazon fashion staple evaluated for premium fabric quality, flattering silhouette, and effortless styling.",
    features: [
      "Curated luxury fashion staple on Amazon US",
      "Verified true-to-size fit based on customer reviews",
      "Amazon Prime eligible with fast delivery and easy returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0C5RC6M9Y"
  },
  {
    id: "trendy-queen-cropped-cardigan-sweaters-f",
    asin: "B0DCW38YR7",
    title: "Trendy Queen Cropped Cardigan Sweaters for Women",
    category: "women",
    subCategory: "Knitwear & Sweaters",
    badge: "Trending Fall Pick",
    price: 14.99,
    originalPrice: 17.99,
    rating: 4.4,
    reviewsCount: 2171,
    image: "assets/pins/trendy-queen-cropped-cardigan-sweaters-f-pin.jpg",
    tags: ["Cardigan", "Cropped Sweater", "Fall Fashion", "Quiet Luxury"],
    shortDesc: "Curated cropped button-front knit cardigan sweater featuring a flattering ribbed crewneck design and ultra-soft breathable drape. Perfect for transitional styling over dresses, tees, or trousers.",
    features: [
      "Ultra-soft fine ribbed knit with comfortable all-day stretch",
      "Flattering cropped silhouette pairs effortlessly with high-waisted bottoms",
      "Versatile button-down front with subtle tortoiseshell accents",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DCW38YR7"
  },
  {
    id: "thermal-underwear-for-women-long-johns-s",
    asin: "B088H5DWV3",
    title: "Thermajane Women's Fleece Lined Thermal Underwear Set",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Winter Warmth Essential",
    price: 19.99,
    originalPrice: 29.99,
    rating: 4.6,
    reviewsCount: 14213,
    image: "assets/products/thermal-underwear-model.jpg",
    tags: ["Thermal Underwear", "Winter Warmth", "Base Layer", "Fleece Lined"],
    shortDesc: "Ultra-soft microfleece interior lining delivers maximum thermal insulation without added bulk. Breathable four-way stretch fabric for comfortable all-day cold weather layering.",
    features: [
      "Ultra-soft microfleece interior lining delivers maximum thermal insulation",
      "Breathable four-way stretch fabric retains its tailored shape",
      "Moisture-wicking dry technology prevents clamminess",
      "Seamless fit under trousers, jeans, and winter knitwear"
    ],
    amazonLink: "https://www.amazon.com/dp/B088H5DWV3"
  },
  {
    id: "casual-summer-sundress",
    asin: "B09N72QM68",
    title: "Elescat Women's Casual Sleeveless Summer Sundress with Pockets",
    category: "women",
    subCategory: "Dresses",
    badge: "Viral Summer Favorite",
    price: 24.99,
    originalPrice: 32.99,
    rating: 4.3,
    reviewsCount: 18500,
    image: "assets/elescat-summer-dress.webp",
    tags: ["Summer Dress", "Casual Chic", "Vacation Wear", "Sundress"],
    shortDesc: "Effortless sleeveless casual sundress featuring a flattering scoop neckline, functional side pockets, and airy swing silhouette. The viral warm-weather staple for vacations and everyday styling.",
    features: [
      "Lightweight, ultra-soft breathable rayon blend with graceful natural drape",
      "Dual deep functional side seam pockets for effortless convenience",
      "Flattering scoop neckline and modest armhole cut for confident all-day coverage",
      "Versatile swing flare silhouette pairs seamlessly with denim jackets, sandals, or sneakers"
    ],
    amazonLink: getAffiliateLink("B09N72QM68")
  },
  {
    id: "vintage-cocktail-dress",
    asin: "B07RKLN54Z",
    title: "DRESSTELLS Vintage A-Line Cocktail & Bridesmaid Dress",
    category: "women",
    subCategory: "Dresses",
    badge: "Trending Wedding Guest",
    price: 43.99,
    originalPrice: 59.99,
    rating: 4.2,
    reviewsCount: 23310,
    image: "assets/dresstells-cocktail-dress.webp",
    tags: ["Cocktail Dress", "Wedding Guest", "Classic Red", "Viral Fashion"],
    shortDesc: "Flattering 1950s tea-length vintage A-line cocktail dress with delicate cap sleeves and pleated bodice. The ultimate wedding guest staple.",
    features: [
      "Feminine cap sleeve with sweetheart pleated neckline",
      "Concealed back zipper & elegant tea-length swing skirt",
      "Breathable high-density stretch blend (94% Nylon, 6% Spandex)",
      "Standard US sizing: XS to 3XL (Over 40+ seasonal colors)"
    ],
    amazonLink: getAffiliateLink("B07RKLN54Z")
  },
  {
    id: "retro-oval-sunglasses",
    asin: "B0H3V41YPX",
    title: "SOJOS Small Oval Polarized Retro Tortoise Sunglasses",
    category: "accessories",
    subCategory: "Eyewear",
    badge: "Under $20",
    price: 15.99,
    originalPrice: 19.99,
    rating: 4.5,
    reviewsCount: 14200,
    image: "assets/sojos-retro-sunglasses.webp",
    tags: ["Old Money", "Summer/Fall", "Accessory", "Viral Dupes"],
    shortDesc: "Chic 90s vintage narrow oval tortoise frames with UV400 polarized brown lenses. Adds instant Old Money and celebrity off-duty vibes.",
    features: [
      "100% UV400 protective polarized TAC brown lenses",
      "Premium gloss tortoise shell acetate narrow oval frame",
      "Reinforced metal hinges with ergonomic curved temples",
      "Includes microfiber cleaning pouch, cloth & protective box"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H3V41YPX&linkCode=ogi&th=1"
  },
  {
    id: "cutout-one-piece-swimsuit",
    asin: "B09NY52NP7",
    title: "Eomenie Tummy Control Cutout One-Piece Swimsuit",
    category: "women",
    subCategory: "Swimwear",
    badge: "Amazon #1 Best Seller",
    price: 36.99,
    originalPrice: 49.99,
    rating: 4.3,
    reviewsCount: 36450,
    image: "assets/eomenie-swimsuit.webp",
    tags: ["Swimwear", "Resort Wear", "Tummy Control", "Viral TikTok"],
    shortDesc: "Amazon's most viral tummy control monokini. Features cross-over scallop cutout bodice, adjustable halter straps, and flattering ruched high-waist design.",
    features: [
      "Flattering cross wrap front with modest midriff cutout",
      "Built-in tummy control ruched panel with full rear coverage",
      "Removable push-up padded cups & adjustable neck tie",
      "Quick-dry chlorine resistant stretch fabric (82% Nylon, 18% Spandex)"
    ],
    amazonLink: getAffiliateLink("B09NY52NP7")
  },
  {
    id: "beach-shirt-coverup",
    asin: "B0GY34D6CM",
    title: "Ekouaer Swimsuit Beach Dress Shirt Cover-Up",
    category: "women",
    subCategory: "Cover-Ups",
    badge: "Vacation Must-Have",
    price: 16.14,
    originalPrice: 19.99,
    rating: 4.2,
    reviewsCount: 21513,
    image: "assets/ekouaer-coverup.webp",
    tags: ["Resort Wear", "Beach Cover-Up", "Summer", "Vacation Chic"],
    shortDesc: "Breezy lightweight boyfriend-style button-down beach coverup shirt dress. Features an open V-neck, cuffed roll-up sleeves, and curved side slits.",
    features: [
      "Flattering deep V-neck with lapel collar & chest pocket",
      "Roll-up 3/4 sleeves with button tabs for versatile styling",
      "Ultra-soft, lightweight & breathable textured fabric",
      "Asymmetrical curved hem with leg-lengthening side slits"
    ],
    amazonLink: getAffiliateLink("B0GY34D6CM")
  },
  {
    id: "foldable-straw-sun-hat",
    asin: "B0852HCQ18",
    title: "FURTALK Foldable Wide-Brim Straw UV Sun Hat",
    category: "accessories",
    subCategory: "Hats",
    badge: "Amazon #1 Best Seller",
    price: 27.99,
    originalPrice: 35.99,
    rating: 4.6,
    reviewsCount: 24100,
    image: "assets/furtalk-sun-hat.webp",
    tags: ["Summer Essential", "UPF 50+", "Travel"],
    shortDesc: "Packable, roll-up wide brim Panama straw hat with UPF 50+ sun protection. The quintessential summer holiday companion.",
    features: [
      "Certified UPF 50+ maximum UV blocking",
      "Foldable and crush-resistant travel design",
      "Adjustable inner hook-and-loop sweatband",
      "Removable wind lanyard for breezy beach days"
    ],
    amazonLink: getAffiliateLink("B0852HCQ18")
  },
  {
    id: "straw-beach-tote",
    asin: "B07Q7ZJQ5V",
    title: "Womens Large Straw Summer Beach Shoulder Tote",
    category: "accessories",
    subCategory: "Bags",
    badge: "Trending Pick",
    price: 19.59,
    originalPrice: 29.99,
    rating: 4.5,
    reviewsCount: 6850,
    image: "assets/straw-beach-tote.webp",
    tags: ["Handmade", "Beach Bag", "Boho Chic"],
    shortDesc: "Handwoven natural straw shoulder bag featuring colorful playful tassel pom-poms. Roomy enough for beach towels, sunglasses, and vacation essentials.",
    features: [
      "100% natural hand-braided corn husk straw",
      "Zipper top closure to secure all valuables",
      "Detachable festive rainbow pom-pom charm",
      "Fully lined interior with slip organization pocket"
    ],
    amazonLink: getAffiliateLink("B07Q7ZJQ5V")
  },
  {
    id: "oversized-trench-coat",
    asin: "B0CCJF2N2B",
    title: "Farktop Oversized Long Double-Breasted Trench Coat",
    category: "women",
    subCategory: "Outerwear",
    badge: "Editor's Pick",
    price: 39.99,
    originalPrice: 65.00,
    rating: 4.8,
    reviewsCount: 3420,
    image: "assets/outfit-manhattan-trench.webp",
    tags: ["Quiet Luxury", "Capsule Wardrobe", "Trending"],
    shortDesc: "Timeless double-breasted silhouette with lapel collar and storm flap. Perfect elevated staple for seasonal layering.",
    features: [
      "Relaxed tailored fit with waist tie belt",
      "Mid-weight windproof blend",
      "True to US sizing (XS - XXL)",
      "Amazon Prime Eligible"
    ],
    amazonLink: getAffiliateLink("B0CCJF2N2B")
  },
  {
    id: "classic-white-sneakers",
    asin: "B0CH9FJY8V",
    title: "Adokoo Classic Minimalist White Leather Sneakers",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Amazon's Choice",
    price: 21.99,
    originalPrice: 25.99,
    rating: 4.6,
    reviewsCount: 12580,
    image: "assets/adokoo-sneakers.webp",
    tags: ["Everyday", "Dupe Alert", "Streetwear"],
    shortDesc: "Crisp white vegan leather sneaker with cushioned memory foam insole. The ultimate street-smart wardrobe anchor.",
    features: [
      "Cloud-comfort orthotic footbed",
      "Stain-resistant wipe-clean surface",
      "Fits true to standard US women's sizes",
      "Over 12,000+ 5-star ratings"
    ],
    amazonLink: getAffiliateLink("B0CH9FJY8V")
  },
  {
    id: "slouchy-hobo-shoulder-bag",
    asin: "B0D99Q3PDV",
    title: "Soft Vegan Leather Slouchy Hobo Shoulder Bag",
    category: "accessories",
    subCategory: "Bags",
    badge: "TikTok Viral",
    price: 28.90,
    originalPrice: 42.00,
    rating: 4.7,
    reviewsCount: 5210,
    image: "assets/slouchy-hobo-bag.webp",
    tags: ["Quiet Luxury", "Budget Dupe", "Must Have"],
    shortDesc: "Sleek crescent slouchy hobo shoulder bag with roomy interior. Looks like an expensive Italian designer piece for under $30.",
    features: [
      "Premium scratch-resistant vegan leather",
      "Secure magnetic zip closure",
      "Fits iPhone Pro Max, wallet & cosmetics",
      "High-converting US viral find"
    ],
    amazonLink: getAffiliateLink("B0D99Q3PDV")
  },
  {
    id: "pleated-wide-leg-trousers",
    asin: "B0DHRD1LWQ",
    title: "NIMIN High-Waisted Wide Leg Work Trouser Pants",
    category: "women",
    subCategory: "Bottoms",
    badge: "Best Seller",
    price: 38.99,
    originalPrice: 49.99,
    rating: 4.6,
    reviewsCount: 8940,
    image: "assets/nimin-trouser-pants.webp",
    tags: ["Office Chic", "Capsule Wardrobe", "Trending"],
    shortDesc: "Flowy, elegant drape with front pleats and side pockets. Instantly elevates casual t-shirts or silk blouses.",
    features: [
      "Flattering high-rise waist with stretch",
      "Wrinkle-resistant breathable fabric",
      "Multiple inseam lengths (Petite & Regular)",
      "Over 8,000+ verified customer reviews"
    ],
    amazonLink: getAffiliateLink("B0DHRD1LWQ")
  },
  {
    id: "heavyweight-fleece-hoodie",
    asin: "B00JUMDZTC",
    title: "Hanes Men's Ultimate Heavyweight Fleece Pullover Hoodie",
    category: "men",
    subCategory: "Tops",
    badge: "Amazon Essential",
    price: 33.00,
    originalPrice: 42.00,
    rating: 4.6,
    reviewsCount: 48200,
    image: "assets/hanes-mens-hoodie.webp",
    tags: ["Streetwear", "Everyday", "Men"],
    shortDesc: "Classic 9.7 oz heavyweight fleece hoodie crafted with patented low-pill, high-stitch density fabric. The ultimate casual layering piece.",
    features: [
      "9.7 oz heavyweight cotton-rich fleece",
      "Jersey-lined hood with metal eyelets",
      "Roomy front kangaroo pouch pocket",
      "Ribbed cuffs and waistband for shape retention"
    ],
    amazonLink: getAffiliateLink("B00JUMDZTC")
  },
  {
    id: "gold-huggie-hoop-earrings",
    asin: "B08CTB2H6T",
    title: "PAVOI 14K Gold Plated Thick Huggie Hoop Earrings",
    category: "accessories",
    subCategory: "Jewelry",
    badge: "Under $15",
    price: 12.95,
    originalPrice: 17.99,
    rating: 4.9,
    reviewsCount: 48400,
    image: "assets/pavoi-huggie-earrings.webp",
    tags: ["Budget Luxury", "Jewelry", "Gift Idea"],
    shortDesc: "Hypoallergenic, lightweight chunky tube hoops plated in 14K real gold. Doesn't tarnish or irritate sensitive ears.",
    features: [
      "Hypoallergenic & lead/nickel-free",
      "Ultra-light hollow tube design",
      "Secure snap-bar clasp",
      "Consistently ranked #1 in Fashion Jewelry"
    ],
    amazonLink: getAffiliateLink("B08CTB2H6T")
  },
  {
    id: "square-neck-workout-romper",
    asin: "B0BXS1MBM9",
    title: "QINSEN Square-Neck Workout Jumpsuit Romper",
    category: "women",
    subCategory: "Activewear",
    badge: "TikTok Viral",
    price: 24.99,
    originalPrice: 32.00,
    rating: 4.6,
    reviewsCount: 22400,
    image: "assets/qinsen-workout-romper.webp",
    tags: ["Dupe Alert", "Workout", "Sculpt"],
    shortDesc: "Double-layered compressive knit with square neckline and bodycon biker shorts. The viral TikTok workout romper with tummy control.",
    features: [
      "Double lined for 100% squat-proof coverage",
      "Wide comfortable tank straps with square neck",
      "Built-in tummy control bodycon snatch fit",
      "Moisture-wicking, 4-way stretch ribbed fabric"
    ],
    amazonLink: getAffiliateLink("B0BXS1MBM9")
  },
  {
    id: "slim-fit-stretch-chinos",
    asin: "B07BJKZGRR",
    title: "Amazon Essentials Men's Slim-Fit Stretch Casual Chino Pant",
    category: "men",
    subCategory: "Bottoms",
    badge: "Amazon #1 Best Seller",
    price: 22.60,
    originalPrice: 32.00,
    rating: 4.5,
    reviewsCount: 31800,
    image: "assets/amazon-mens-chino.webp",
    tags: ["Everyday", "Smart Casual", "Men"],
    shortDesc: "Comfort-stretch cotton twill chino with a modern slim fit through the thigh and leg. Perfect transition piece from casual workday to weekend.",
    features: [
      "98% Cotton, 2% Elastane all-day comfort stretch",
      "Tailored slim taper at the ankle",
      "Deep reinforced front and welt back pockets",
      "Machine washable & wrinkle-resistant finish"
    ],
    amazonLink: getAffiliateLink("B07BJKZGRR")
  },
  {
    id: "chunky-chelsea-booties",
    asin: "B08KHXGR58",
    title: "Soda Pilot Women's Chunky Lug Sole Chelsea Booties",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Fall Essential",
    price: 39.98,
    originalPrice: 59.99,
    rating: 4.7,
    reviewsCount: 21500,
    image: "assets/soda-chelsea-booties.webp",
    tags: ["Fall/Winter", "Trending", "Boots"],
    shortDesc: "Weatherproof ankle boots with an aggressive lug sole and elastic side goring. Effortlessly pairs with dresses or jeans.",
    features: [
      "Waterproof synthetic matte finish",
      "Non-slip rugged rubber tread",
      "Pull-on tab for easy entry",
      "High comfort memory footbed"
    ],
    amazonLink: getAffiliateLink("B08KHXGR58")
  },
  {
    id: "oversized-turtleneck-sweater",
    asin: "B07XKH9K5M",
    title: "ANRABESS Oversized Turtleneck Batwing Ribbed Knit Sweater",
    category: "women",
    subCategory: "Sweaters",
    badge: "Best Seller",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.8,
    reviewsCount: 38400,
    image: "assets/anrabess-turtleneck-sweater.webp",
    tags: ["Fall/Winter", "Cozy", "Viral"],
    shortDesc: "Plush chunky knit with ribbed cuffs and slouchy cowl neck. The #1 sweater on Amazon with tens of thousands of reviews.",
    features: [
      "Cloud-soft hypoallergenic yarn",
      "Cozy side-split hem design",
      "Flattering draped fit for all body types",
      "Over 30+ colors available on Amazon"
    ],
    amazonLink: getAffiliateLink("B07XKH9K5M")
  },
  {
    id: "minimalist-mens-leather-watch",
    asin: "B07Q7NQ3WB",
    title: "BUREI Ultra-Thin Minimalist Men's Leather Watch",
    category: "accessories",
    subCategory: "Watches",
    badge: "Top Rated",
    price: 29.99,
    originalPrice: 45.00,
    rating: 4.7,
    reviewsCount: 9400,
    image: "assets/burei-mens-watch.webp",
    tags: ["Quiet Luxury", "Everyday", "Men"],
    shortDesc: "Classic minimalist analog dial with date window and genuine embossed leather strap. Water-resistant up to 30M.",
    features: [
      "Ultra-thin 6.5mm slim stainless steel case",
      "Scratch-resistant coated glass crystal",
      "Genuine breathable stitched leather strap",
      "Precision Japanese quartz movement with auto-calendar"
    ],
    amazonLink: getAffiliateLink("B07Q7NQ3WB")
  },
  {
    id: "mens-white-tennis-sneakers",
    asin: "B0BVQC4TLH",
    title: "FRACORA Men's Minimalist White Leather Tennis Sneakers",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Trending Pick",
    price: 26.99,
    originalPrice: 39.99,
    rating: 4.5,
    reviewsCount: 4800,
    image: "assets/fracora-mens-sneakers.webp",
    tags: ["Streetwear", "Minimalist", "Men", "White Sneakers"],
    shortDesc: "Clean, low-top white casual sneakers with cushioned insole and non-slip rubber cupsole. The quintessential smart-casual men's sneaker.",
    features: [
      "Durable wipe-clean vegan leather upper",
      "Breathable fabric lining & cushioned footbed",
      "Sturdy vulcanized rubber outsole for grip",
      "Classic versatile low-profile design"
    ],
    amazonLink: getAffiliateLink("B0BVQC4TLH")
  },
  {
    id: "pocket-split-maxi-dress",
    asin: "B0CR5D81C8",
    title: "GRECERELLE Women's Casual Loose Pocket Split Maxi Dress",
    category: "women",
    subCategory: "Dresses",
    badge: "Amazon's Choice",
    price: 19.99,
    rating: 4.4,
    reviewsCount: 4850,
    image: "assets/grecerelle-maxi-dress.webp",
    tags: ["Vacation Chic", "Resort Wear", "Everyday", "Maxi Dress"],
    shortDesc: "Effortless, breezy sleeveless maxi dress featuring a relaxed silhouette, convenient side pockets, and flattering side walking split.",
    features: [
      "Ultra-soft breathable stretch knit fabric with wrinkle-free drape",
      "Convenient deep functional side pockets & stylish side slit",
      "Thoughtful modest armhole cut for confident all-day coverage",
      "Versatile resort & summer staple for vacations, errands, or casual dining"
    ],
    amazonLink: getAffiliateLink("B0CR5D81C8")
  },
  {
    id: "ekouaer-black-v-neck-button-cuff-blouse",
    asin: "B0HCNPL5Q8",
    title: "Ekouaer Black V-Neck Professional Top — Puff Sleeves, Button Cuffs",
    category: "women",
    subCategory: "Tops & Blouses",
    badge: "Trending Pick",
    price: 19.99,
    rating: 4.4,
    reviewsCount: 633,
    image: "assets/products/ekouaer-black-v-neck-button-cuff-blouse.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Fall Fashion", "Workwear"],
    shortDesc: "Soft, breathable black blouse with a flattering drape, puff shoulders and triple-button cuffs — a business-casual staple for the fall capsule wardrobe.",
    features: [
      "Soft, breathable fabric with a beautiful drape that flatters most body types",
      "Puff shoulders and triple-button cuffs with a V-neckline that elongates the neck",
      "3/4 sleeves cover the upper arms for a leaner line",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0HCNPL5Q8"
  },
  {
    id: "ifendei-beige-skinny-belt-gold-buckle",
    asin: "B08XNCQHZ1",
    title: "IFENDEI Beige Skinny Belt — Gold Pin Buckle, Thin Waist Belt",
    category: "women",
    subCategory: "Belts & Accessories",
    badge: "Trending Pick",
    price: 12.99,
    rating: 4.6,
    reviewsCount: 122,
    image: "assets/products/ifendei-beige-skinny-belt-gold-buckle.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Fall Fashion", "Accessories"],
    shortDesc: "Classic skinny belt in soft beige faux leather with a polished gold pin buckle — the quiet-luxury finishing touch for dresses, coats and jeans.",
    features: [
      "Classic skinny belt in soft faux leather with a polished gold pin buckle",
      "Slim 0.90-inch width that cinches waists without bulk",
      "Four sizes to fit waist sizes from 24 to 37 inches",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B08XNCQHZ1"
  },
  {
    id: "serenita-burgundy-paisley-pashmina-shawl",
    asin: "B0C1L3KWLV",
    title: "SERENITA Burgundy Paisley Pashmina Shawl — Large Cashmere-Feel Wrap",
    category: "women",
    subCategory: "Scarves & Wraps",
    badge: "Trending Pick",
    price: 14.98,
    rating: 4.5,
    reviewsCount: 3689,
    image: "assets/products/serenita-burgundy-paisley-pashmina-shawl.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Fall Fashion", "Winter Essential"],
    shortDesc: "Oversized burgundy and gold paisley pashmina shawl with fringe trim — a soft cashmere-feel wrap for fall evenings, travel and winter layering.",
    features: [
      "Oversized pashmina shawl in a rich burgundy and gold paisley jacquard with fringe trim",
      "Soft cashmere-feel fabric that drapes as a wrap, scarf or evening shawl",
      "Reversible styling doubles the ways to coordinate it with a fall and winter wardrobe",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0C1L3KWLV"
  },
  {
    id: "saodimallsu-womens-button-cardigan-sweat",
    asin: "B0H3KMF929",
    title: "Saodimallsu Womens Button Cardigan Sweaters Fall Chunky Knit",
    category: "women",
    subCategory: "Knitwear & Sweaters",
    badge: "Curated Pick",
    price: 38.98,
    originalPrice: 52.99,
    rating: 4.4,
    reviewsCount: 25,
    image: "assets/products/saodimallsu-womens-button-cardigan-sweat.jpg",
    tags: ["Cardigan", "Chunky Knit", "Fall Fashion", "Quiet Luxury"],
    shortDesc: "Chunky-knit button-front cardigan sweater with a cozy fall-ready drape. An easy layering piece over tees, dresses, and turtlenecks.",
    features: [
      "Chunky knit construction with a soft, cozy hand-feel",
      "Classic button-front design for versatile styling",
      "Relaxed fall silhouette that layers effortlessly",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H3KMF929"
  },
  {
    id: "nine-west-womens-mesh-bracelet-watch-gold",
    asin: "B0979QJWQJ",
    title: "Nine West Women's Mesh Bracelet Watch — Gold Rectangular",
    category: "women",
    subCategory: "Watches",
    badge: "Trending Pick",
    price: 29.99,
    rating: 4.4,
    reviewsCount: 14478,
    image: "assets/products/nine-west-womens-mesh-bracelet-watch-gold.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Fall Fashion", "Accessories"],
    shortDesc: "Gold-tone rectangular watch with a champagne Roman-numeral dial and a fine gold mesh bracelet — a quiet-luxury everyday piece that dresses up denim and tailoring alike.",
    features: [
      "Gold-tone rectangular case with a champagne dial and Roman numerals",
      "Fine gold mesh bracelet strap for a polished, jewelry-like finish",
      "Mineral glass dial window with reliable quartz movement",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0979QJWQJ"
  },
  {
    id: "golden-hour-womens-two-tone-bracelet-watch-white-dial",
    asin: "B0G1HFF6X5",
    title: "GOLDEN HOUR Women's Bracelet Analog Watch — Two-Tone, White Dial",
    category: "women",
    subCategory: "Watches",
    badge: "Trending Pick",
    price: 20.99,
    rating: 4.2,
    reviewsCount: 318,
    image: "assets/products/golden-hour-womens-two-tone-bracelet-watch-white-dial.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Fall Fashion", "Accessories"],
    shortDesc: "Two-tone silver-and-gold bracelet watch with an easy-reader white dial and date window — the everyday classic that pairs with both silver and gold jewelry.",
    features: [
      "Two-tone silver-and-gold stainless steel bracelet band",
      "Easy-reader white dial with a date window and gold bezel",
      "Foldover clasp with push button for a secure fit",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0G1HFF6X5"
  },
  {
    id: "ugg-womens-leather-turn-cuff-gloves-black",
    asin: "B079RLZ3GF",
    title: "UGG Women's Leather Turn Cuff Gloves — Black Sheepskin Shearling",
    category: "women",
    subCategory: "Gloves & Accessories",
    badge: "Trending Pick",
    price: 177.99,
    rating: 4.3,
    reviewsCount: 754,
    image: "assets/products/ugg-womens-leather-turn-cuff-gloves-black.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Fall Fashion", "Winter Essentials"],
    shortDesc: "Black leather turn-cuff gloves in water-resistant sheepskin with a plush shearling cuff — winter warmth that still looks refined with a wool coat and boots.",
    features: [
      "100% sheepskin leather with a water-resistant finish",
      "Turn cuff with plush shearling trim for extra winter warmth",
      "Sleek pull-on design with a buckle strap detail",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B079RLZ3GF"
  },
  {
    id: "kate-kasin-burnt-orange-suede-mini-skirt",
    asin: "B0FCMDWM2F",
    title: "Kate Kasin Burnt Orange Suede Mini Pencil Skirt — High Waist, Pockets",
    category: "women",
    subCategory: "Skirts",
    badge: "Trending Pick",
    price: 26.99,
    rating: 4.2,
    reviewsCount: 265,
    image: "assets/products/kate-kasin-burnt-orange-suede-mini-skirt.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Fall Fashion", "Skirts"],
    shortDesc: "Burnt-orange faux-suede mini pencil skirt with a high waist, button closure and deep front pockets — the fall texture piece that makes a cream knit and ankle boots look considered.",
    features: [
      "Ultra-soft faux suede with moderate stretch, unlined for easy fall layering",
      "Two deep front pockets hold a phone, cards and keys without adding bulk",
      "High waist with elastic back, hidden zipper and button closure for a secure fit",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FCMDWM2F"
  },
  {
    id: "pavoi-paperclip-layered-necklace-white-gold",
    asin: "B09LDD9Q1X",
    title: "PAVOI Paperclip Layered Necklace — Double Layered, White Gold",
    category: "women",
    subCategory: "Necklaces",
    badge: "Trending Pick",
    price: 17.95,
    rating: 4.5,
    reviewsCount: 66,
    image: "assets/products/pavoi-paperclip-layered-necklace-white-gold.jpg",
    tags: ["Amazon Fashion", "Quiet Luxury", "Fall Fashion", "Accessories"],
    shortDesc: "Double-layered paperclip chain in white gold — two joined 14K gold-plated layers that give a polished layered look with zero tangling and zero effort.",
    features: [
      "14K gold-plated double-layered paperclip chain with elongated oval links",
      "Two joined layers that sit perfectly without tangling",
      "Lightweight everyday layering necklace for knits, blouses and dresses",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B09LDD9Q1X"
  },
  {
    id: "grace-karin-sequin-cocktail-party-dress",
    asin: "B0FC6PM3XP",
    title: "GRACE KARIN Sequin Cocktail Party Dress — Lake Green, Sparkly Glitter Sleeves",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 53.99,
    originalPrice: 59.99,
    rating: 4.0,
    reviewsCount: 702,
    image: "assets/products/grace-karin-sequin-cocktail-party-dress.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Party Dresses", "Sequin Dress"],
    shortDesc: "All-over sequins in deep lake green with flutter sleeves and a wrap hem — the Christmas party and New Year's Eve dress, fully lined so the sparkle stays comfortable all night.",
    features: [
      "All-over sequin shell in a polyester-elastane blend with real stretch — fully lined, so the sparkle never feels scratchy",
      "Flutter cap sleeves with mesh ruffle detail, a crew neckline and a button keyhole back",
      "Elastic waist and a wrap-style hem on an above-knee bodycon cut that moves easily all night",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FC6PM3XP"
  },
  {
    id: "berylove-sequin-midi-bodycon-holiday-dress",
    asin: "B0FWRR5R52",
    title: "BeryLove Sequin Midi Bodycon Holiday Party Dress — Lavender",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 42.55,
    originalPrice: 44.79,
    rating: 4.0,
    reviewsCount: 283,
    image: "assets/products/berylove-sequin-midi-bodycon-holiday-dress.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Party Dresses", "Evening Dresses"],
    shortDesc: "Lavender sequins on a cowl-neck bodycon midi with front ruching and a side slit — a romantic holiday party dress that reads formal, not flashy, at under $45.",
    features: [
      "Shimmery sequin fabric that is skin-friendly and stretchy, with the sequins sewn in so they stay put while you dance",
      "Cowl neckline on slim spaghetti straps with a figure-skimming bodycon cut",
      "Front ruching and a side slit on a midi length that keeps the look formal-occasion appropriate",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FWRR5R52"
  },
  {
    id: "prettygarden-knit-sweater-maxi-dress",
    asin: "B0C7KGJK71",
    title: "PRETTYGARDEN Knit Sweater Maxi Dress — Army Green, Lantern Sleeve V-Neck",
    category: "women",
    subCategory: "Dresses",
    badge: "Thanksgiving Pick",
    price: 26.99,
    rating: 4.4,
    reviewsCount: 842,
    image: "assets/products/prettygarden-knit-sweater-maxi-dress.jpg",
    tags: ["Amazon Fashion", "Sweater Dresses", "Fall Fashion", "Thanksgiving Outfit"],
    shortDesc: "A ribbed-knit maxi sweater dress in army green with lantern sleeves and a tie waist — cosy enough for Thanksgiving dinner, polished enough for the family photo.",
    features: [
      "Soft and stretchy knit fabric that feels comfortable against the skin all day",
      "Flattering V-neckline with long lantern sleeves and ribbed cuffs",
      "Self-tie belt defines the waist; the maxi bodycon length pairs with boots or heels",
      "Amazon Prime eligible with fast shipping and free 30-day returns"
    ],
    amazonLink: "https://www.amazon.com/dp/B0C7KGJK71"
  },
  {
    id: "grace-karin-cap-sleeve-sequin-midi-dress-rose-gold",
    asin: "B0D31PV5FC",
    title: "GRACE KARIN Cap Sleeve Sequin Midi Dress \u2014 Rose Gold",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 59.99,
    rating: 4.0,
    reviewsCount: 685,
    image: "assets/products/grace-karin-cap-sleeve-sequin-midi-dress-rose-gold.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Party Dresses", "Sequin Dress"],
    shortDesc: "Rose-gold sequins, plain cap sleeves and a fully lined body \u2014 the sparkly midi for Christmas parties and New Year's Eve, with an elastic waist that keeps it comfortable all night.",
    features: [
      "All-over sequin shell in a polyester-elastane blend with real stretch \u2014 fully lined, so the sparkle never feels scratchy",
      "Plain cap sleeves, a crew neckline and a button keyhole back on an above-knee midi cut",
      "Elastic waistline and a hips-wrapped silhouette that flatters without restricting",
      "Made for cocktail parties, weddings, birthdays, Christmas and New Year's Eve \u2014 one dress for the whole season"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D31PV5FC"
  },
  {
    id: "grace-karin-cap-sleeve-bodycon-midi-dress-royal-blue",
    asin: "B0FM23WPT5",
    title: "GRACE KARIN Cap Sleeve Bodycon Midi Dress \u2014 Royal Blue",
    category: "women",
    subCategory: "Dresses",
    badge: "Hanukkah Evening Pick",
    price: 43.69,
    originalPrice: 45.99,
    rating: 4.3,
    reviewsCount: 486,
    image: "assets/products/grace-karin-cap-sleeve-bodycon-midi-dress-royal-blue.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Midi Dresses", "Work Dresses"],
    shortDesc: "A royal-blue cap-sleeve bodycon midi with a ruched waist and hidden back zip \u2014 polished enough for Hanukkah dinners, the office and formal gatherings, in the festival's own blue.",
    features: [
      "Cap sleeves and a crew neckline on a bodycon midi cut with a ruched waist",
      "Hidden back zip and a centre back slit for easy movement",
      "95% polyester, 5% elastane with a soft lining \u2014 comfortable all day",
      "Sizes S to 2XL, with the seller's size chart on the listing for accurate fit"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FM23WPT5"
  },
  {
    id: "ekouaer-satin-button-down-nightshirt-dark-pink",
    asin: "B0BBQV871Z",
    title: "Ekouaer Satin Button-Down Nightshirt \u2014 Dark Pink",
    category: "women",
    subCategory: "Sleepwear",
    badge: "Christmas Gift Pick",
    price: 16.99,
    originalPrice: 19.99,
    rating: 4.4,
    reviewsCount: 6485,
    image: "assets/products/ekouaer-satin-button-down-nightshirt-dark-pink.jpg",
    tags: ["Amazon Fashion", "Christmas Gifts", "Sleepwear", "Satin Nightshirt"],
    shortDesc: "Soft satin, a classic button-down collar and a relaxed boyfriend fit \u2014 the under-$25 satin nightshirt that makes a genuinely useful Christmas gift, rated 4.4 by 6,485 buyers.",
    features: [
      "100% polyester satin \u2014 soft, lightweight, breathable and skin-friendly",
      "Notch collar, full button front and 3/4 sleeves in a loose boyfriend fit",
      "High-low hem that covers comfortably \u2014 a nightshirt, not lingerie",
      "A listed gift pick for girlfriend, wife, mother, sister or friends \u2014 Christmas, birthdays and beyond"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BBQV871Z"
  },
  {
    id: "grace-karin-velvet-cowl-neck-dress-wine-red",
    asin: "B0D7HXG3B9",
    title: "GRACE KARIN Velvet Cowl Neck Dress \u2014 Wine Red",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 39.97,
    rating: 4.3,
    reviewsCount: 793,
    image: "assets/products/grace-karin-velvet-cowl-neck-dress-wine-red.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Party Dresses", "Velvet Dress"],
    shortDesc: "Wine-red velvet, a draped cowl neckline and a ruched mermaid hem \u2014 the holiday party dress that looks far more expensive than $39.97.",
    features: [
      "Vintage cowl neckline with a sleeveless cut and zipper closure \u2014 a polished, feminine neckline with vintage-inspired charm",
      "Fitted bodycon shape with a ruched waist and mermaid hem \u2014 follows your curves, with stretchy fabric for comfortable movement",
      "Soft, stretchy velvet with a rich sheen and beautiful drape \u2014 the depth of wine red reads expensive in party light",
      "Made for weddings, cocktail parties, date nights, graduations, birthdays, holiday parties and formal dinners \u2014 one dress for the whole season"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D7HXG3B9"
  },
  {
    id: "sissyaki-velvet-maxi-dress-caramel",
    asin: "B0CBKGZSY2",
    title: "Sissyaki Velvet Maxi Dress \u2014 Caramel",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 59.99,
    rating: 4.3,
    reviewsCount: 603,
    image: "assets/products/sissyaki-velvet-maxi-dress-caramel.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Party Dresses", "Velvet Dress"],
    shortDesc: "Caramel ribbed velvet, a V-neck twist front and a flowing pleated A-line skirt \u2014 the Thanksgiving-to-New-Year's-Eve maxi with pockets.",
    features: [
      "Flattering V-neck with a twisted knot front and short puff sleeves \u2014 highlights the collarbone and pairs with any necklace",
      "Ruched waist and a high-waist A-line skirt with two deep side pockets \u2014 holds a phone, keys or lipstick discreetly",
      "Soft ribbed velvet in warm caramel \u2014 comfortable, stretchy and warm for winter weddings and holiday parties",
      "Easy pull-on closure with no stiff zippers \u2014 made for corporate holiday parties, Thanksgiving dinners and New Year\u2019s Eve"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CBKGZSY2"
  },
  {
    id: "dream-pairs-slingback-kitten-heels-gold",
    asin: "B0D93F7R6S",
    title: "DREAM PAIRS Women Slingback Kitten Heels \u2014 Gold",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Holiday Party Pick",
    price: 29.99,
    originalPrice: 33.99,
    rating: 4.2,
    reviewsCount: 343,
    image: "assets/products/dream-pairs-slingback-kitten-heels-gold.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Party Heels", "Gold Heels"],
    shortDesc: "Metallic gold slingback kitten heels with a padded insole and a 2.95-inch heel \u2014 the comfortable party heel for every holiday dress.",
    features: [
      "Timeless single-strap open-toe slingback in metallic gold \u2014 understated chic that goes with every party dress",
      "Padded 4mm latex insole cushions your feet and supports your arch \u2014 comfortable through a whole evening",
      "2.95-inch kitten heel lengthens the leg without compromising comfort",
      "Adjustable ankle strap with a buckle \u2014 a customized, secure fit that stays put while you dance"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D93F7R6S"
  },
  {
    id: "grace-karin-two-piece-sequin-dress-blue",
    asin: "B0DNF9GM3Y",
    title: "GRACE KARIN Two Piece Sequin Dress with Jacket \u2014 Blue",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 46.99,
    rating: 4.1,
    reviewsCount: 409,
    image: "assets/products/grace-karin-two-piece-sequin-dress-blue.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Party Dresses", "Sequin Dress"],
    shortDesc: "Royal-blue sequins with a matching chiffon jacket \u2014 the two-piece holiday dress that covers Christmas parties and New Year's Eve in one elegant set.",
    features: [
      "Two-piece set: sequin dress with a matching chiffon jacket \u2014 sequin material with a comfy lining",
      "Sleeveless V-neck A-line dress, hits at ankle, hidden back zip",
      "3/4-sleeve open-front chiffon shrug with sequin sleeve cuff",
      "Made for wedding parties, birthdays, dating, homecoming and evening parties \u2014 one set for the whole season"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DNF9GM3Y"
  },
  {
    id: "ekouaer-satin-pajama-set-striped-blue",
    asin: "B0CJJ6MPKS",
    title: "Ekouaer Satin Pajama Set \u2014 Striped Blue",
    category: "women",
    subCategory: "Basics & Loungewear",
    badge: "Christmas Gift Pick",
    price: 16.91,
    rating: 4.5,
    reviewsCount: 2927,
    image: "assets/products/ekouaer-satin-pajama-set-striped-blue.jpg",
    tags: ["Amazon Fashion", "Christmas Gifts", "Sleepwear", "Satin Pajamas"],
    shortDesc: "Light-blue striped satin, a button-down notch-collar top and drawstring shorts \u2014 the gift-ready Christmas-morning pajama set for $16.91.",
    features: [
      "95% polyester, 5% spandex silky satin \u2014 soft, smooth, breathable and skin-friendly",
      "Short-sleeve button-down top with notch collar and full button front",
      "Boxer shorts with drawstring elastic waist and ruffle hem",
      "A listed gift pick for Christmas Day, New Year, birthdays and beyond"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CJJ6MPKS"
  },
  {
    id: "grace-karin-mock-neck-dress-peacock-blue",
    asin: "B0DDHBLM8X",
    title: "GRACE KARIN Mock Neck Business Work Dress — Peacock Blue",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.3,
    reviewsCount: 694,
    image: "assets/products/grace-karin-mock-neck-dress-peacock-blue.jpg",
    tags: ["Amazon Fashion", "Holiday Dresses", "Work Dresses", "Mock Neck Dress"],
    shortDesc: "Peacock-blue mock neck, gold double-breasted buttons and a hips-wrapped bodycon midi cut — the office-party dress that works the room and the boardroom.",
    features: [
      "Mock neck, hidden back zip, front buttons and center back slit — hits below the knee",
      "Double-breasted bodycon midi with a hips-wrapped silhouette, moderately stretchy",
      "Contrast fabric: anti-wrinkle, lined, moderately thick and breathable",
      "Made for business cocktail parties and a day at the office"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DDHBLM8X"
  },
  {
    id: "tindtop-formal-evening-clutch-black",
    asin: "B0C3LC21LY",
    title: "TINDTOP Formal Evening Clutch — Black",
    category: "women",
    subCategory: "Bags",
    badge: "Christmas Gift Pick",
    price: 12.79,
    rating: 4.5,
    reviewsCount: 1126,
    image: "assets/products/tindtop-formal-evening-clutch-black.jpg",
    tags: ["Amazon Fashion", "Christmas Gifts", "Evening Bags", "Clutch Bags"],
    shortDesc: "Black satin, a rhinestone-covered flap and a detachable silver chain — the $12.79 evening clutch that finishes every holiday dress in this edit.",
    features: [
      "Satin fabric with a clear rhinestone overlay — sparkly rhinestones in varied sizes on the flap",
      "Front flap with magnetic button closure; 8.6 × 4.7 × 2.1 in — roomy for phone, cards, keys and lipstick",
      "3-in-1 style: evening bag, crossbody or shoulder bag with a detachable silver chain",
      "Perfect for weddings, birthdays, homecoming, prom, parties and cocktails"
    ],
    amazonLink: "https://www.amazon.com/dp/B0C3LC21LY"
  },
  {
    id: "missnine-bow-flap-evening-bag-gold",
    asin: "B0DBZJ5HRJ",
    title: "Missnine Bow Flap Evening Bag — Gold",
    category: "women",
    subCategory: "Bags",
    badge: "Christmas Gift Pick",
    price: 12.99,
    originalPrice: 43.99,
    rating: 4.2,
    reviewsCount: 69,
    image: "assets/products/missnine-bow-flap-evening-bag-gold.jpg",
    tags: ["Amazon Fashion", "Christmas Gifts", "Evening Bags", "Clutch Bags"],
    shortDesc: "Gold satin, a big bow flap with rhinestone strips and a detachable chain — the $12.99 evening bag that turns any holiday dress into a party look.",
    features: [
      "Gold satin clutch with a large bow flap and rhinestone strips — sparkle that catches the light",
      "Magnetic closure; 9 × 1.7 × 5 in — roomy for phone, lipstick, cards, keys and cash",
      "Detachable chain — carry it as a clutch, shoulder bag or crossbody",
      "Made for weddings, parties, proms, cocktail parties and formal events"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DBZJ5HRJ"
  },
  {
    id: "m-mooham-gold-initial-bracelet-letter-a",
    asin: "B08CHHM5DJ",
    title: "M MOOHAM Gold Initial Bracelet — Letter A, 14K Gold Plated",
    category: "women",
    subCategory: "Jewelry",
    badge: "Stocking Stuffer Pick",
    price: 7.99,
    originalPrice: 9.99,
    rating: 4.6,
    reviewsCount: 1568,
    image: "assets/products/m-mooham-gold-initial-bracelet-letter-a.jpg",
    tags: ["Amazon Fashion", "Christmas Gifts", "Gold Bracelets", "Initial Bracelets", "Stocking Stuffers"],
    shortDesc: "A gold love-knot chain with an engraved letter-A disc — the $7.99 stocking stuffer that reads like a much more personal gift.",
    features: [
      "Love-knot bracelet with an engraved initial disc — letter A, 14K gold plated",
      "Adjustable knot closure, 2.6 in inner diameter — fits most wrists",
      "Premium 316L stainless steel — hypoallergenic, lead free, nickel free, never fades or tarnishes",
      "Arrives in a gift box with a message card — ready for giving"
    ],
    amazonLink: "https://www.amazon.com/dp/B08CHHM5DJ"
  },
  {
    id: "bbonlinedress-halter-cocktail-hi-lo-dress-red",
    asin: "B0D5B38Q3K",
    title: "Bbonlinedress Halter Cocktail Hi-Lo Prom Dress — Red",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 39.99,
    originalPrice: 46.54,
    rating: 4.3,
    reviewsCount: 1633,
    image: "assets/products/bbonlinedress-halter-cocktail-hi-lo-dress-red.jpg",
    tags: ["Amazon Fashion", "Christmas Party", "Holiday Dresses", "Red Dresses", "Cocktail Dresses"],
    shortDesc: "A red halter-neck cocktail dress with a ruffled hi-lo hem — the $39.99 party dress that turns a December night into an entrance.",
    features: [
      "Halter neckline with a ruffled hem — the red dress that owns the room",
      "Hi-lo hemline: shorter in front, longer at the back, made to move",
      "Made for cocktail parties, proms, weddings, dates, homecoming and holiday evenings",
      "Ruffled hem adds a playful, feminine finish to a classic cocktail shape"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D5B38Q3K"
  },
  {
    id: "dream-pairs-strappy-stiletto-lace-up-heeled-sandals-hot-pink",
    asin: "B0D3DFZ4PY",
    title: "DREAM PAIRS Strappy Stiletto Lace-Up Heeled Sandals — Hot Pink",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Party Heels Pick",
    price: 24.99,
    rating: 4.4,
    reviewsCount: 444,
    image: "assets/products/dream-pairs-strappy-stiletto-lace-up-heeled-sandals-hot-pink.jpg",
    tags: ["Amazon Fashion", "Party Heels", "Holiday Party", "Heeled Sandals", "Date Night"],
    shortDesc: "Hot pink strappy stilettos with lace-up ankle ties and a 3.93-inch heel — the $24.99 party shoes that finish every holiday dress in this edit.",
    features: [
      "Square open toe with thin crisscross straps and lace-up ankle ties",
      "3.93-inch stiletto heel — height that still lets you dance all night",
      "Padded 4mm latex insole cushions the foot and supports the arch",
      "Made for proms, parties, dates and every holiday night out"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D3DFZ4PY"
  },
  {
    id: "perzeal-bow-tie-neck-peplum-bodycon-midi-dress-burgundy",
    asin: "B095X7NVGB",
    title: "PerZeal Bow Tie Neck Peplum Bodycon Midi Dress — Burgundy",
    category: "women",
    subCategory: "Dresses",
    badge: "Date Night Pick",
    price: 32.99,
    rating: 4.2,
    reviewsCount: 3083,
    image: "assets/products/perzeal-bow-tie-neck-peplum-bodycon-midi-dress-burgundy.jpg",
    tags: ["Amazon Fashion", "Burgundy Dress", "Peplum Dress", "Date Night", "Holiday Dresses"],
    shortDesc: "A burgundy bow-neck peplum bodycon midi dress with a knee-length pencil skirt — the $32.99 date-night dress rated 4.2 by 3,083 Amazon buyers.",
    features: [
      "Bow tie neckline with a peplum waist — the burgundy dress that flatters every curve",
      "Bodycon pencil skirt with a side ruffle, knee length and short sleeves",
      "Back zipper closure; stretchy spandex and polyester that moves with you",
      "Made for evening, party, prom, weddings, business and formal occasions"
    ],
    amazonLink: "https://www.amazon.com/dp/B095X7NVGB"
  },
  {
    id: "berylove-formal-flutter-sleeve-wedding-guest-long-dress-army-green",
    asin: "B0H14521TY",
    title: "BeryLove Formal Flutter Sleeve Wedding Guest Long Dress — Army Green",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 44.79,
    rating: 4.0,
    reviewsCount: 519,
    image: "assets/products/berylove-formal-flutter-sleeve-wedding-guest-long-dress-army-green.jpg",
    tags: ["Amazon Fashion", "Wedding Guest Dress", "Holiday Dresses", "Green Dress", "Cocktail Dresses"],
    shortDesc: "An army-green flutter-sleeve long dress with a layered ruffle hem — the $44.79 wedding-guest dress that works for every December party.",
    features: [
      "Flutter sleeves and a fitted bodice — elegance without trying too hard",
      "Layered ruffles and an asymmetrical hem that moves as you walk",
      "Flared skirt, flattering and sophisticated, made for weddings and cocktails",
      "Army green — the deep, festive shade that photographs beautifully"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H14521TY"
  },
  {
    id: "ever-pretty-sequin-mermaid-formal-dress-silver",
    asin: "B07T42DFQT",
    title: "Ever-Pretty Sequin Mermaid Double V-Neck Sleeveless Formal Dress — Silver",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 89.89,
    rating: 4.1,
    reviewsCount: 3114,
    image: "assets/products/ever-pretty-sequin-mermaid-formal-dress-silver.jpg",
    tags: ["Amazon Fashion", "Sequin Dress", "Mermaid Dress", "Holiday Dresses", "Formal Dress"],
    shortDesc: "A silver sequin mermaid gown with a double V-neck and floor-length fishtail — the $89.89 formal dress rated 4.1 by 3,114 Amazon buyers.",
    features: [
      "Double V-neck and sleeveless bodice — embroidered sequins that catch the light from every angle",
      "Bodycon fishtail mermaid silhouette, floor length with a concealed zipper up the back",
      "Silver sequins on a smooth lining — glamour without the scratch",
      "Made for glamorous evenings, proms, military balls and cruise formal nights"
    ],
    amazonLink: "https://www.amazon.com/dp/B07T42DFQT"
  },
  {
    id: "btfbm-high-neck-ruched-bodycon-mini-dress-peacock-blue",
    asin: "B0DTDVYV5F",
    title: "BTFBM High Neck Ruched Bodycon Mini Dress — Peacock Blue",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 9.99,
    originalPrice: 45.99,
    rating: 4.2,
    reviewsCount: 160,
    image: "assets/products/btfbm-high-neck-ruched-bodycon-mini-dress-peacock-blue.jpg",
    tags: ["Amazon Fashion", "Bodycon Dress", "Mini Dress", "Holiday Dresses", "Party Dress"],
    shortDesc: "A peacock-blue high-neck ruched bodycon mini dress — the $9.99 party dress rated 4.2 by 160 Amazon buyers.",
    features: [
      "High mock neck and sleeveless bodice — a clean, elegant line that dresses up with gold jewellery",
      "Ruched side detailing that skims the waist — bodycon without the squeeze",
      "Lightweight, breathable fabric — comfortable from the office party to the last dance",
      "Made for cocktail nights, date nights, club evenings and wedding-guest moments"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DTDVYV5F"
  },
  {
    id: "prettygarden-floral-puff-sleeve-mini-dress-black-white-flower",
    asin: "B0BPM98FWC",
    title: "PRETTYGARDEN Floral Puff Sleeve Mini Dress — Black White Flower",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 16.99,
    originalPrice: 49.99,
    rating: 4.4,
    reviewsCount: 520,
    image: "assets/products/prettygarden-floral-puff-sleeve-mini-dress-black-white-flower.jpg",
    tags: ["Amazon Fashion", "Floral Dress", "Mini Dress", "Holiday Dresses", "Party Dress"],
    shortDesc: "A black-white floral puff-sleeve mini dress with a square neck and ruffle hem — the $16.99 party dress rated 4.4 by 520 Amazon buyers.",
    features: [
      "Square neckline and short puff sleeves — a romantic line that flatters shoulders and collarbones",
      "Smocked, ruched bodice that hugs without pinching — bodycon with give",
      "Flared ruffle hem that moves — the mini that dances back",
      "Black base with a small white floral print — reads dressy at a party, easy at brunch"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BPM98FWC"
  },
  {
    id: "prettygarden-strapless-tube-bodycon-ruched-maxi-dress-dark-blue",
    asin: "B0DQT3CXXP",
    title: "PRETTYGARDEN Strapless Tube Bodycon Ruched Maxi Dress — Dark Blue",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 14.99,
    originalPrice: 57.99,
    rating: 4.1,
    reviewsCount: 138,
    image: "assets/products/prettygarden-strapless-tube-bodycon-ruched-maxi-dress-dark-blue.jpg",
    tags: ["Amazon Fashion", "Bodycon Dress", "Maxi Dress", "Holiday Dresses", "Party Dress"],
    shortDesc: "A dark-blue strapless tube bodycon ruched maxi dress with a back slit — the $14.99 party dress rated 4.1 by 138 Amazon buyers.",
    features: [
      "Strapless tube bodice with ruched sides — a clean, sculpted line that dresses up with gold jewellery",
      "Bodycon maxi with a back slit — floor-length drama that still lets you walk and dance",
      "Soft, stretchy fabric — comfortable from the office party to the last dance",
      "Made for cocktail nights, date nights, weddings and evening parties"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DQT3CXXP"
  },
  {
    id: "dkny-balloon-sleeve-twist-front-chiffon-midi-dress-midnight-navy",
    asin: "B0BRRPQMX3",
    title: "DKNY Balloon Sleeve Twist Front Chiffon Midi Dress — Midnight Navy",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 78.40,
    originalPrice: 129.00,
    rating: 4.1,
    reviewsCount: 106,
    image: "assets/products/dkny-balloon-sleeve-twist-front-chiffon-midi-dress-midnight-navy.jpg",
    tags: ["Amazon Fashion", "Chiffon Dress", "Midi Dress", "Holiday Dresses", "Date Night Dress"],
    shortDesc: "A midnight-navy balloon-sleeve twist-front chiffon midi dress — the $78.40 day-to-night dress rated 4.1 by 106 Amazon buyers.",
    features: [
      "Sheer 3/4 balloon sleeves and a surplice V-neck — soft structure with movement",
      "Front twist at the waist and a fit-and-flare silhouette — definition without a belt",
      "Asymmetric hi-lo hem with a sheer chiffon overlay — the midi that floats when you walk",
      "Day-to-night by design — from the office to date night with a shoe change"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BRRPQMX3"
  },
  {
    id: "memoriesea-one-shoulder-high-split-maxi-dress-shallow-apricot",
    asin: "B0CN65VHKZ",
    title: "Memoriesea One-Shoulder High-Split Maxi Dress — Shallow Apricot",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 49.99,
    rating: 4.3,
    reviewsCount: 6485,
    image: "assets/products/memoriesea-one-shoulder-high-split-maxi-dress-shallow-apricot.jpg",
    tags: ["Amazon Fashion", "One Shoulder Dress", "Maxi Dress", "Holiday Dresses", "Date Night Dress"],
    shortDesc: "A shallow-apricot one-shoulder high-split maxi dress with a draped ruched bodice — the $49.99 party dress rated 4.3 by 6,485 Amazon buyers.",
    features: [
      "One-shoulder draped bodice with ruched detailing — a sculpted satin line that dresses up with gold jewellery",
      "High side slit over a floor-length maxi — drama that still lets you walk and dance",
      "Lightweight, soft, shiny satin-look fabric — smooth and comfortable from dinner to the last dance",
      "Made for date nights, holiday parties, cocktails, weddings and Christmas evenings"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CN65VHKZ"
  },
  {
    id: "cololura-sequin-halter-tassel-mermaid-maxi-dress-black-gold",
    asin: "B0FG8GQY5Y",
    title: "Cololura Sequin Halter Tassel Mermaid Maxi Dress — Black & Gold",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 64.59,
    originalPrice: 78.99,
    rating: 4.5,
    reviewsCount: 829,
    image: "assets/products/cololura-sequin-halter-tassel-mermaid-maxi-dress-black-gold.jpg",
    tags: ["Amazon Fashion", "Sequin Dress", "Mermaid Maxi Dress", "Holiday Dresses", "Evening Gown"],
    shortDesc: "A black-and-gold sequin halter tassel mermaid maxi dress with draped chain shoulders — the $64.59 evening gown rated 4.5 by 829 Amazon buyers.",
    features: [
      "Halter neckline with open shoulder cutouts and draped gold chain-and-tassel detailing — the statement shoulders that carry the whole look",
      "Black sequin fabric with gold sequin embellishment, 95% polyester and 5% spandex — shimmering, stretchy and breathable through a long evening",
      "Curve-hugging bodycon construction with a long mermaid hem — a dramatic sparkling silhouette",
      "Made for prom, masquerade parties, black-tie events, cocktail evenings, balls and banquets"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FG8GQY5Y"
  },
  {
    id: "amazon-essentials-cotton-modal-pajama-set",
    asin: "B0D8V4PC76",
    title: "Amazon Essentials Cotton Modal Pajama Set — Blush Floral",
    category: "women",
    subCategory: "Sleepwear & Lounge",
    badge: "Stocking Stuffer Pick",
    price: 22.40,
    originalPrice: 23.70,
    rating: 4.5,
    reviewsCount: 11077,
    image: "assets/products/amazon-essentials-cotton-modal-pajama-set.jpg",
    tags: ["Amazon Fashion", "Pajama Set", "Amazon Essentials", "Christmas Gifts", "Loungewear"],
    shortDesc: "A super-soft cotton-modal pajama set with a button-front notch-collar top and full-length pants in a blush floral print — the $22.40 giftable sleep set rated 4.5 by 11,077 Amazon buyers.",
    features: [
      "Super-soft cotton-modal jersey with gentle stretch — breathable comfort for sleeping and lounging",
      "Button-front long-sleeve top with a classic notch collar, single patch pocket and delicate contrast piping",
      "Full-length pants with an elasticated waistband and adjustable tie waist — relaxed through the hip and thigh",
      "Made for slow holiday mornings, cozy nights in and gifting — the stocking stuffer that feels premium"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D8V4PC76"
  },
  {
    id: "simplee-v-neck-velvet-maxi-dress-burnt-orange",
    asin: "B0C7Q3XDM7",
    title: "Simplee V-Neck Velvet Maxi Dress — Burnt Orange",
    category: "women",
    subCategory: "Dresses",
    badge: "Holiday Party Pick",
    price: 59.99,
    rating: 4.5,
    reviewsCount: 2410,
    image: "assets/products/simplee-v-neck-velvet-maxi-dress-burnt-orange.jpg",
    tags: ["Amazon Fashion", "Velvet Dress", "Maxi Dress", "Holiday Dresses", "Wedding Guest"],
    shortDesc: "A burnt-orange velvet maxi dress with a V-neckline, short flutter sleeves and a smocked empire waist — the $59.99 holiday party dress rated 4.5 by 2,410 Amazon buyers.",
    features: [
      "Rich burnt-orange velvet with fine pleats — soft, flowy and lightweight with a flattering light-catching sheen",
      "V-neckline with short flutter sleeves and a smocked high empire waist that skims comfortably over the tummy",
      "A-line ankle-length skirt in an easy pull-on fit — size-inclusive fits run to plus, true to size per buyers",
      "Made for Christmas parties, holiday dinners, weddings and evening events"
    ],
    amazonLink: "https://www.amazon.com/dp/B0C7Q3XDM7"
  },
  {
    id: "dream-pairs-square-toe-knee-high-riding-boots-tan",
    asin: "B0DWT1KVZD",
    title: "DREAM PAIRS Square Toe Knee High Riding Boots — Tan",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Winter Staple",
    price: 52.99,
    rating: 4.2,
    reviewsCount: 649,
    image: "assets/products/dream-pairs-square-toe-knee-high-riding-boots-tan.jpg",
    tags: ["Amazon Fashion", "Knee High Boots", "Riding Boots", "Winter Boots", "Quiet Luxury"],
    shortDesc: "Tan knee-high riding boots with a chic square toe, a low 1.8-inch block heel and an easy side zip — the $52.99 winter boot rated 4.2 by 649 Amazon buyers.",
    features: [
      "Chic square toe on a classic knee-high riding silhouette — pairs with dresses, skirts and jeans alike",
      "Comfortable 1.8-inch low block heel — all-day height without the wobble",
      "Side zipper for easy on and off, in a smooth faux-leather finish in warm tan",
      "Made for winter days out, holiday markets, office looks and sweater-dress outfits"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DWT1KVZD"
  },
  {
    id: "patricia-nash-carducci-leather-tote-brown",
    asin: "B00KWK1T80",
    title: "Patricia Nash Carducci Leather Tote — Brown",
    category: "women",
    subCategory: "Bags",
    badge: "Premium Gift Pick",
    price: 239.00,
    originalPrice: 280.00,
    rating: 4.4,
    reviewsCount: 77,
    image: "assets/products/patricia-nash-carducci-leather-tote-brown.jpg",
    tags: ["Amazon Fashion", "Leather Tote", "Satchel Bag", "Designer Gift", "Quiet Luxury"],
    shortDesc: "A full-grain Italian leather satchel tote with a tooled floral front and twisted rope handles — the $239.00 statement bag rated 4.4 by 77 Amazon buyers.",
    features: [
      "Full-grain Italian leather satchel with a tooled floral front — craftsmanship-first, built to last",
      "Twisted rope leather handles with a vintage-inspired top-zip silhouette and a dust bag included",
      "Organised interior: main compartment with a zip pocket, two slip pockets and two additional compartments",
      "13½″ W × 10½″ H × 6″ D with a 10″ handle drop — a true everyday large tote",
      "A giftable statement piece for Christmas, birthdays and milestone moments"
    ],
    amazonLink: "https://www.amazon.com/dp/B00KWK1T80/?tag=likeefashionh-20"
  },
  {
    id: "pavoi-3mm-cz-classic-tennis-bracelet-yellow-gold",
    asin: "B07TBN9JRJ",
    title: "PAVOI 14K Gold Plated 3mm CZ Classic Tennis Bracelet — Yellow Gold",
    category: "women",
    subCategory: "Jewelry",
    badge: "Best Seller",
    price: 20.95,
    rating: 4.3,
    reviewsCount: 32410,
    image: "assets/products/pavoi-3mm-cz-classic-tennis-bracelet-yellow-gold.jpg",
    tags: ["Amazon Fashion", "Tennis Bracelet", "Gold Jewelry", "Stocking Stuffers", "Christmas Gifts"],
    shortDesc: "A 14K yellow-gold tennis bracelet with a continuous row of 3mm cubic zirconia stones — the $20.95 best seller rated 4.3 by 32,410 Amazon buyers.",
    features: [
      "3mm cubic zirconia stones in a continuous four-prong 14K gold-plated setting — the classic tennis-bracelet line",
      "14K yellow-gold plated finish with a secure box clasp — the #1 Best Seller in Women's Tennis Bracelets",
      "Sizes 6.5–7.5 inches in yellow, white and rose gold — this listing is the 6.5-inch yellow-gold version",
      "2K+ bought in the past month — the giftable bracelet 32,410 buyers already rated 4.3 stars",
      "A ready-to-gift stocking stuffer at $20.95 — under the $25 gift band"
    ],
    amazonLink: "https://www.amazon.com/dp/B07TBN9JRJ/?tag=likeefashionh-20"
  },
  {
    id: "swomog-silk-satin-pajama-set-pink",
    asin: "B087D369NS",
    title: "SWOMOG Silk Satin Pajama Set — Pink, Short-Sleeve Button-Down Top with Long Pants",
    category: "women",
    subCategory: "Sleepwear",
    badge: "Holiday Gift Pick",
    price: 18.99,
    originalPrice: 23.99,
    rating: 4.5,
    reviewsCount: 2034,
    image: "assets/products/swomog-silk-satin-pajama-set-pink.jpg",
    tags: ["Amazon Fashion", "Satin Pajamas", "Christmas Gifts", "Stocking Stuffers", "Gift For Her"],
    shortDesc: "A light-pink silk-satin pajama set with a short-sleeve button-down top and matching long pants — the $18.99 Christmas-morning set rated 4.5 by 2,034 Amazon buyers.",
    features: [
      "Silky satin two-piece set — short-sleeve button-down top with black piping, chest pocket and black buttons, matching long pants",
      "Light pink satin with a soft sheen, in 100+ colors and patterns — this listing is the pink short-sleeve top and long-pants set",
      "4.5 stars from 2,034 Amazon buyers — rated 9/10 on pricehistory.app",
      "At $18.99 it is the lowest price ever tracked for this set (average $21, highest $23.99)",
      "A ready-to-gift stocking stuffer at $18.99 — under the $25 gift band"
    ],
    amazonLink: "https://www.amazon.com/dp/B087D369NS/?tag=likeefashionh-20"
  },
  {
    id: "anne-klein-womens-bracelet-watch-champagne-gold",
    asin: "B09WNHPB79",
    title: "Anne Klein Women's Bracelet Watch — Champagne Dial, Gold-Tone",
    category: "women",
    subCategory: "Watches",
    badge: "Top Rated",
    price: 30.53,
    originalPrice: 75.00,
    rating: 4.6,
    reviewsCount: 6648,
    image: "assets/products/anne-klein-womens-bracelet-watch-champagne-gold.jpg",
    tags: ["Amazon Fashion", "Gold Watch", "Watches", "Christmas Gifts", "Gift For Her"],
    shortDesc: "A gold-tone rectangular bracelet watch with a light champagne dial and Roman numerals — the $34.98 gift pick rated 4.6 by 6,619 Amazon buyers.",
    features: [
      "Gold-tone rectangular case with a light champagne dial, Roman numerals XII and VI, and ANNE KLEIN under XII",
      "Gold-tone link bracelet with a jewelry clasp and extender link — adjusts to a 7-inch wrist",
      "4.6 stars from 6,619 Amazon buyers — rated 9.2/10 on pricehistory.app",
      "At $34.98 it is 53% off the $75.00 list price (highest tracked $90.00)",
      "A ready-to-gift Christmas pick at $34.98 — the gold watch that finishes a party outfit"
    ],
    amazonLink: "https://www.amazon.com/dp/B09WNHPB79/?tag=likeefashionh-20"
  },
  {
    id: "grace-karin-sequin-open-front-blazer-black",
    asin: "B0D9H7JYWS",
    title: "GRACE KARIN Sequin Open-Front Blazer — Black, 3/4 Sleeve",
    category: "women",
    subCategory: "Blazers",
    badge: "Holiday Party Pick",
    price: 23.99,
    originalPrice: 33.24,
    rating: 4.2,
    reviewsCount: 250,
    image: "assets/products/grace-karin-sequin-open-front-blazer-black.jpg",
    tags: ["Amazon Fashion", "Sequin Blazer", "Christmas Party", "Stocking Stuffers", "Gift For Her"],
    shortDesc: "A black sequin open-front blazer with 3/4 sleeves that turns a camisole and trousers into a holiday-party outfit — $23.99, rated 4.2 by 250 Amazon buyers, in sizes S–2XL.",
    features: [
      "All-over black sequins on a soft, lightweight knit — lined, open-front V-neck blazer silhouette with 3/4 sleeves",
      "Sizes S–2XL, so the party layer works across the size range, not just sample sizes",
      "4.2 stars from 250 Amazon buyers — rated 8.4/10 on pricehistory.app",
      "At $23.99 it sits below its $33.24 tracked average price (highest tracked $45.99)",
      "The under-$25 holiday-party layer: over a satin camisole, a slip dress or a plain tee with leather-look trousers"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D9H7JYWS/?tag=likeefashionh-20"
  },
  {
    id: "iswee-genuine-leather-satchel-bag-black",
    asin: "B0C5BTQGDJ",
    title: "Iswee Genuine Leather Satchel Bag — Black",
    category: "women",
    subCategory: "Bags",
    badge: "Leather Gift Pick",
    price: 134.99,
    rating: 4.4,
    reviewsCount: 332,
    image: "assets/products/iswee-genuine-leather-satchel-bag-black.jpg",
    tags: ["Amazon Fashion", "Leather Bag", "Satchel Bag", "Gift For Her", "Quiet Luxury"],
    shortDesc: "A black vegetable-tanned genuine leather satchel with twin top handles and a detachable crossbody strap — $134.99, rated 4.4 by 332 Amazon buyers.",
    features: [
      "Vegetable-tanned genuine leather that develops a vintage patina and softens with use",
      "Twin top handles plus a detachable, adjustable crossbody strap",
      "Medium satchel, about 10.4 x 4.7 x 10.4 inches and 1.85 lb, silver-tone hardware",
      "4.4 stars from 332 Amazon buyers — rated 8.8/10 on pricehistory.app",
      "At $134.99 it is at its $134.99 list price on December 29, 2026 — the November $107.99 dip has ended"
    ],
    amazonLink: "https://www.amazon.com/dp/B0C5BTQGDJ/?tag=likeefashionh-20"
  },
  {
    id: "enjoynight-cotton-capri-pajama-set-grey-coffee-cup",
    asin: "B07PSMDTQR",
    title: "ENJOYNIGHT Cotton Capri Pajama Set — Grey Coffee-Cup Print, Short-Sleeve V-Neck Top",
    category: "women",
    subCategory: "Sleepwear",
    badge: "Stocking Stuffer Pick",
    price: 19.99,
    originalPrice: 23.99,
    rating: 4.5,
    reviewsCount: 21772,
    image: "assets/products/enjoynight-cotton-capri-pajama-set-grey-coffee-cup.jpg",
    tags: ["Amazon Fashion", "Cotton Pajamas", "Christmas Gifts", "Stocking Stuffers", "Gift For Her"],
    shortDesc: "A soft cotton-blend capri pajama set in heather grey with a playful coffee-cup print — the $19.99 stocking-stuffer gift set rated 4.5 by 21,772 Amazon buyers, in sizes S–3XL.",
    features: [
      "Soft, breathable cotton-blend two-piece set — short-sleeve V-neck top with matching capri pants",
      "Heather-grey coffee-cup print with small pink hearts; stretchy elastic waist on the capris",
      "Sizes S through 3XL — a genuinely inclusive range that makes gifting easy",
      "4.5 stars from 21,772 Amazon buyers — rated 9/10 on pricehistory.app",
      "At $19.99 it is 17% below the $23.99 list price, inside the under-$25 stocking-stuffer band"
    ],
    amazonLink: "https://www.amazon.com/dp/B07PSMDTQR/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
{
    id: "achiou-touchscreen-winter-gloves-dark-green",
    asin: "B0936Y7DY5",
    title: "Achiou Touchscreen Winter Gloves — Dark Green Knit, Soft Fleece-Lined",
    category: "women",
    subCategory: "Gloves & Accessories",
    badge: "Stocking Stuffer Pick",
    price: 8.99,
    originalPrice: 9.99,
    rating: 4.3,
    reviewsCount: 67365,
    image: "assets/products/achiou-touchscreen-winter-gloves-dark-green.jpg",
    tags: ["Amazon Fashion", "Winter Gloves", "Christmas Gifts", "Stocking Stuffers", "Gift For Her"],
    shortDesc: "Dark green-black marled knit touchscreen winter gloves with black fingertips and a soft fleece lining — the $8.99 stocking stuffer rated 4.3 by 67,365 Amazon buyers.",
    features: [
      "Triple-finger conductive fingertips — text, swipe and take photos without bare hands",
      "Dark green-black marled knit with black fingertips, soft fleece lining and ribbed cuff",
      "Anti-slip silicone palm for a secure grip on a phone or coffee cup",
      "4.3 stars from 67,365 Amazon buyers — rated 8.6/10 on pricehistory.app",
      "At $8.99 it is 10% below the $9.99 list price, deep inside the under-$25 stocking-stuffer band"
    ],
    amazonLink: "https://www.amazon.com/dp/B0936Y7DY5/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "ekouaer-emerald-green-satin-pajama-set-ruffle",
    asin: "B0CDWNB3D9",
    title: "Ekouaer Emerald Green Satin Pajama Set — Ruffle-Trim Shorts Set",
    category: "women",
    subCategory: "Sleepwear",
    badge: "Christmas Gift Pick",
    price: 19.99,
    rating: 4.5,
    reviewsCount: 628,
    image: "assets/products/ekouaer-emerald-green-satin-pajama-set-ruffle.jpg",
    tags: ["Amazon Fashion", "Satin Pajamas", "Christmas Gifts", "Stocking Stuffers", "Gift For Her"],
    shortDesc: "An emerald green satin pajama set with a ruffle-trim button-down top and matching ruffle-hem shorts — the $19.99 Christmas-morning gift set rated 4.5 by 628 Amazon buyers.",
    features: [
      "Emerald green satin two-piece set — short-sleeve button-down top with notch collar, V-neck and chest pocket",
      "Ruffle trim on the sleeves and shorts hems; shorts have a soft elastic waist and two side pockets",
      "Soft, breathable, lightweight satin fabric; machine washable, hand wash suggested",
      "4.5 stars from 628 Amazon buyers — rated 9.0/10 on pricehistory.app",
      "At $19.99 (was $29.99 in early December) it is a Christmas gift and stocking-stuffer pick, checked December 21, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CDWNB3D9/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "allegra-k-white-cropped-faux-fur-coat",
    asin: "B0B3CR21WN",
    title: "Allegra K White Cropped Faux Fur Coat — Formal Bolero Jacket",
    category: "women",
    subCategory: "Outerwear",
    badge: "Holiday Party Pick",
    price: 49.99,
    rating: 4.5,
    reviewsCount: 162,
    image: "assets/products/allegra-k-white-cropped-faux-fur-coat.jpg",
    tags: ["Amazon Fashion", "Faux Fur Coat", "Holiday Party", "Quiet Luxury", "Wedding Guest"],
    shortDesc: "A plush white cropped faux fur bolero with shawl lapel, long sleeves and open front — the $49.99 holiday layer over slip dresses and velvet gowns, rated 4.5 by 162 Amazon buyers.",
    features: [
      "Smooth plush white faux fur with soft shawl/notched lapel collar",
      "Cropped open-front bolero with long sleeves, two side pockets and full lining",
      "Formal wedding-bolero silhouette for Christmas parties, New Year's Eve and date nights",
      "4.5 stars from 162 Amazon buyers — rated 9.0/10 on pricehistory.app",
      "At $49.99 it is a holiday outfit completer, checked December 23, 2026"
    ],
    amazonLink: getAffiliateLink("B0B3CR21WN")
  },
  {
    id: "btfbm-dusty-rose-satin-midi-skirt",
    asin: "B0CN4K48HQ",
    title: "BTFBM Dusty Rose Satin Midi Skirt — High-Waist A-Line",
    category: "women",
    subCategory: "Skirts",
    badge: "Quiet Luxury Pick",
    price: 34.99,
    rating: 4.3,
    reviewsCount: 2691,
    image: "assets/products/btfbm-dusty-rose-satin-midi-skirt.jpg",
    tags: ["Amazon Fashion", "Satin Skirt", "Quiet Luxury", "Holiday Outfit", "Capsule Wardrobe"],
    shortDesc: "A dusty-rose satin A-line midi skirt with elastic high waist and soft ruffle hem — the $34.99 quiet-luxury separate for holiday dinners and date nights, rated 4.3 by 2,691 Amazon buyers.",
    features: [
      "Smooth dusty-rose satin with silk-like sheen and elegant drape",
      "Elastic high waist, A-line silhouette, ruffle hem below the knee",
      "Pairs with knits, blouses and tees — holiday, wedding-guest and office looks",
      "4.3 stars from 2,691 Amazon buyers — rated 8.6/10 on pricehistory.app",
      "At $34.99 it is a capsule staple, checked December 24, 2026"
    ],
    amazonLink: getAffiliateLink("B0CN4K48HQ")
  },
  {
    id: "uborse-ivory-pearl-beaded-evening-clutch",
    asin: "B082HLZ2HT",
    title: "UBORSE Ivory Pearl Beaded Evening Clutch — Pearl Chain Bag",
    category: "women",
    subCategory: "Evening Bags",
    badge: "Quiet Luxury Pick",
    price: 39.99,
    rating: 4.5,
    reviewsCount: 1193,
    image: "assets/products/uborse-ivory-pearl-beaded-evening-clutch.jpg",
    tags: ["Amazon Fashion", "Pearl Clutch", "Evening Bag", "Quiet Luxury", "Holiday Outfit"],
    shortDesc: "A handmade ivory pearl beaded evening clutch with pearl-and-crystal clasp and two detachable straps — the $39.99 quiet-luxury outfit completer rated 4.5 by 1,193 Amazon buyers.",
    features: [
      "Handmade ivory pearl beading with gold-tone frame and pearl-and-crystal clasp",
      "Two detachable straps: 12.6-inch pearl strap and 47-inch metal chain",
      "9.5 x 2.4 x 5.9 inches, velvet interior — fits phone, keys, lipstick and cards",
      "4.5 stars from 1,193 Amazon buyers — rated 9.0/10 on pricehistory.app",
      "At $39.99 it is the New Year's Eve completer, checked December 25, 2026"
    ],
    amazonLink: getAffiliateLink("B082HLZ2HT")
  },
  {
    id: "madam-uniq-silver-sequin-fringe-tassel-mini-dress",
    asin: "B0C6WTTC66",
    title: "Madam Uniq Silver Sequin Fringe Mini Dress — Tassel Party Dress",
    category: "women",
    subCategory: "Party Dresses",
    badge: "New Year’s Eve Pick",
    price: 55.99,
    originalPrice: 69.99,
    rating: 4.6,
    reviewsCount: 145,
    image: "assets/products/madam-uniq-silver-sequin-fringe-tassel-mini-dress.jpg",
    tags: ["Amazon Fashion", "Sequin Dress", "New Year’s Eve", "Party Dress", "Fringe Dress"],
    shortDesc: "A silver sequin fringe tassel mini dress with square neckline and thin straps — the $55.99 New Year’s Eve party dress rated 4.6 by 145 Amazon buyers, down 20% from $69.99.",
    features: [
      "Tiered silver sequin fringe tassels that move when you dance",
      "Square neckline, thin spaghetti straps, backless mini silhouette",
      "Fully lined 100% polyester, US sizes XS (US 2) to XL (US 10)",
      "4.6 stars from 145 Amazon buyers — rated 9.2/10 on pricehistory.app",
      "At $55.99 (was $69.99) it is the New Year’s Eve entrance dress, checked December 26, 2026"
    ],
    amazonLink: getAffiliateLink("B0C6WTTC66")
  },
  {
    id: "floerns-black-satin-cowl-neck-slip-midi-dress",
    asin: "B09LTRHJYK",
    title: "Floerns Black Satin Cowl Neck Slip Midi Dress — Little Black Dress",
    category: "women",
    subCategory: "Party Dresses",
    badge: "New Year’s Eve Pick",
    price: 26.58,
    originalPrice: 39.99,
    rating: 4.3,
    reviewsCount: 1262,
    image: "assets/products/floerns-black-satin-cowl-neck-slip-midi-dress.jpg",
    tags: ["Amazon Fashion", "Satin Dress", "Little Black Dress", "New Year’s Eve", "Slip Dress"],
    shortDesc: "A black satin cowl neck slip midi dress with thin spaghetti straps — the $26.58 little black dress rated 4.3 by 1,262 Amazon buyers, down 33% from $39.99.",
    features: [
      "Draped cowl neckline with thin spaghetti straps, sleeveless slip silhouette",
      "Fluid black satin-look fabric, long midi hem that skims the body",
      "Non-stretch fabric — check the brand size chart before ordering",
      "4.3 stars from 1,262 Amazon buyers — rated 8.6/10 on pricehistory.app",
      "At $26.58 (was $39.99) it is the New Year’s Eve little black dress, checked December 27, 2026"
    ],
    amazonLink: getAffiliateLink("B09LTRHJYK")
  },
  {
    id: "modatope-brown-knee-high-stiletto-boots",
    asin: "B0F8B9K88M",
    title: "Modatope Brown Knee High Stiletto Boots — Tall Winter Boots",
    category: "women",
    subCategory: "Boots",
    badge: "Winter Staple",
    price: 59.99,
    rating: 4.2,
    reviewsCount: 701,
    image: "assets/products/modatope-brown-knee-high-stiletto-boots.jpg",
    tags: ["Amazon Fashion", "Knee High Boots", "Tall Boots", "Winter Outfits", "Quiet Luxury"],
    shortDesc: "Rich brown knee-high stiletto boots with a clean unadorned shaft, 4-inch heel on a small platform and side zipper — the $59.99 tall winter boot rated 4.2 by 701 Amazon buyers.",
    features: [
      "Smooth chocolate-brown knee-high shaft, no buckles, straps or logos",
      "4-inch stiletto heel on a 0.59-inch platform, softly pointed round toe",
      "Side zipper for easy on and off, breathable lining and padded insole",
      "4.2 stars from 701 Amazon buyers — rated 8.4/10 on pricehistory.app",
      "At $59.99 it is the tall boot for sweater dresses, velvet midis and dark denim, checked December 28, 2026"
    ],
    amazonLink: getAffiliateLink("B0F8B9K88M")
  },
  {
    id: "belle-poque-black-white-tweed-sweater-blazer",
    asin: "B0D8P889PR",
    title: "Belle Poque Black & White Tweed Sweater Blazer — Gold-Button Jacket",
    category: "women",
    subCategory: "Blazers",
    badge: "Quiet Luxury Pick",
    price: 36.99,
    rating: 4.4,
    reviewsCount: 266,
    image: "assets/products/belle-poque-black-white-tweed-sweater-blazer.jpg",
    tags: ["Amazon Fashion", "Tweed Jacket", "Quiet Luxury", "Capsule Wardrobe", "Work Outfits"],
    shortDesc: "A black-and-white tweed sweater blazer with black braided trim, gold-tone buttons and patch pockets — the $36.99 French-jacket staple rated 4.4 by 266 Amazon buyers.",
    features: [
      "Black-and-white tweed check knit with black braided trim and scalloped hem",
      "V-neckline, five gold-tone buttons, two front patch pockets",
      "Sweater-blazer hybrid — soft knit comfort, tailored look",
      "Checked December 22, 2026 at $36.99, in stock on Amazon US"
    ],
    amazonLink: getAffiliateLink("B0D8P889PR")
  },
  {
    id: "cololura-sequin-one-shoulder-mermaid-gown-black-gold",
    asin: "B0FQCPK7T6",
    title: "Cololura Sequin One-Shoulder Mermaid Gown — Black & Gold",
    category: "women",
    subCategory: "Dresses",
    badge: "New Year's Eve Pick",
    price: 75.99,
    rating: 4.2,
    reviewsCount: 820,
    image: "assets/products/cololura-sequin-one-shoulder-mermaid-gown-black-gold.jpg",
    tags: ["Amazon Fashion", "Sequin Dress", "New Years Eve Dress", "Black Tie Gown", "Holiday Party Dress"],
    shortDesc: "A black floor-length mermaid gown with shimmering gold sequins and an asymmetric one-shoulder neckline, sizes S to 3XL — $75.99, rated 4.2 by 820 Amazon buyers.",
    features: [
      "Black floor-length mermaid gown covered in shimmering gold sequins in a wavy lattice pattern",
      "Asymmetric one-shoulder neckline with a small ruffle cap sleeve; fitted bodycon shaping with stretch (95% polyester, 5% spandex)",
      "Sizes S (US 2-4) to 3XL (US 22-24) — an extended size run; check the brand size chart before ordering",
      "4.2 stars from 820 Amazon buyers — rated 8.4/10 on pricehistory.app",
      "At $75.99 it is a New Year's Eve and black-tie party pick, checked December 20, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FQCPK7T6/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "wytidian-wine-satin-evening-clutch-tassel",
    asin: "B0DK69YVLP",
    title: "Wytidian Wine Satin Evening Clutch — Gold Chain & Tassel",
    category: "women",
    subCategory: "Bags & Clutches",
    badge: "Stocking Stuffer Pick",
    price: 19.99,
    rating: 4.4,
    reviewsCount: 282,
    image: "assets/products/wytidian-wine-satin-evening-clutch-tassel.jpg",
    tags: ["Amazon Fashion", "Evening Clutch", "Wine Clutch", "Stocking Stuffers", "Gift For Her"],
    shortDesc: "A wine satin evening clutch with geometric pleats, gold frame clasp, chain strap and tassel — $19.99, rated 4.4 by 282 Amazon buyers.",
    features: [
      "Wine satin clutch with geometric pleated front, gold-tone frame clasp and side tassel",
      "Two removable gold chain straps — carry as a clutch, handbag or shoulder chain bag; magnetic closure",
      "6.75 x 2.75 x 4.25 inches — fits a regular phone up to 6.1 inches, cards, keys and lipstick",
      "4.4 stars from 282 Amazon buyers — rated 8.8/10 on pricehistory.app",
      "At $19.99 it is a stocking-stuffer gift pick, checked December 19, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DK69YVLP/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "lorome-winter-beanie-scarf-gloves-set-light-gray",
    asin: "B0CC2K9HSG",
    title: "LOROME Winter Beanie, Scarf & Gloves Set — Light Gray Chunky Knit",
    category: "women",
    subCategory: "Hats, Scarves & Gloves",
    badge: "Stocking Stuffer Pick",
    price: 17.98,
    originalPrice: 25.99,
    rating: 4.6,
    reviewsCount: 5260,
    image: "assets/products/lorome-winter-beanie-scarf-gloves-set-light-gray.jpg",
    tags: ["Amazon Fashion", "Winter Beanie", "Scarf Gloves Set", "Stocking Stuffers", "Gift For Her"],
    shortDesc: "Light gray chunky cable-knit beanie, infinity scarf and touchscreen gloves as one matching 3-piece set — $17.99 (was $25.99), rated 4.6 by 5,260 Amazon buyers.",
    features: [
      "Matching 3-piece set — chunky cable-knit beanie, infinity scarf and touchscreen gloves in light gray",
      "Plush fleece-lined beanie with double-layered brim; small tan patch detail on beanie and scarf",
      "Touchscreen thumb and index fingertips — use a phone without bare hands",
      "4.6 stars from 5,260 Amazon buyers — rated 9.2/10 on pricehistory.app",
      "At $17.99 it is 30% below the $25.99 list price, checked December 18, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CC2K9HSG/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "jewlpire-sterling-silver-box-chain-necklace-24-inch",
    asin: "B07Z3QL4FH",
    title: "Jewlpire 925 Sterling Silver Box Chain Necklace — 24 Inch, 0.8mm",
    category: "women",
    subCategory: "Jewelry",
    badge: "Stocking Stuffer Pick",
    price: 19.99,
    rating: 4.4,
    reviewsCount: 19573,
    image: "assets/products/jewlpire-sterling-silver-box-chain-necklace-24-inch.jpg",
    tags: ["Amazon Fashion", "Silver Necklace", "Box Chain", "Stocking Stuffers", "Gift For Her"],
    shortDesc: "A delicate 0.8mm 925 sterling silver box chain necklace with a lobster claw clasp, 24 inch — the $19.99 sterling silver chain rated 4.4 by 19,573 Amazon buyers.",
    features: [
      "Genuine 925 sterling silver — hypoallergenic, nickel-free, anti-oxidation finish",
      "Delicate 0.8mm box-link chain with a sturdy lobster claw clasp",
      "24-inch length layers over sweaters and holiday dresses; wear solo or with a light pendant",
      "4.4 stars from 19,573 Amazon buyers — rated 8.8/10 on pricehistory.app",
      "At $12.39 it is 38% below the $19.99 list price, deep inside the under-$25 stocking-stuffer band"
    ],
    amazonLink: "https://www.amazon.com/dp/B07Z3QL4FH/?tag=likeefashionh-20"
  },
  {
    id: "cicy-bell-black-single-button-blazer",
    asin: "B07WD9BS96",
    title: "Cicy Bell Black Single-Button Blazer — Notch Lapel, Long Sleeve",
    category: "women",
    subCategory: "Blazers & Jackets",
    badge: "Best Seller",
    price: 43.68,
    originalPrice: 58.99,
    rating: 4.0,
    reviewsCount: 23612,
    image: "assets/products/cicy-bell-black-single-button-blazer.jpg",
    tags: ["Amazon Fashion", "Black Blazer", "Workwear", "Quiet Luxury", "Capsule Wardrobe"],
    shortDesc: "Amazon's #1 best-selling women's blazer: a tailored black single-button blazer with notch lapels and flap pockets — $43.68, rated 4.0 by 23,612 Amazon buyers.",
    features: [
      "#1 best seller in Women's Blazers & Suit Jackets on Amazon",
      "Tailored slim fit with notch lapels, single button and two functional flap pockets",
      "Wrinkle-resistant stretch fabric (75% polyester, 19% viscose, 6% spandex), fully lined",
      "4.0 stars from 23,612 Amazon buyers — rated 8/10 on pricehistory.app",
      "At $43.68 it is 26% below the $58.99 list price and under its $50.21 tracked average"
    ],
    amazonLink: "https://www.amazon.com/dp/B07WD9BS96/?tag=likeefashionh-20"
  },
  {
    id: "maxigerui-velvet-maxi-dress-army-green",
    asin: "B0FKBFQ9H2",
    title: "Maxigerui Velvet Maxi Dress — Army Green, Puff Sleeve V-Neck",
    category: "women",
    subCategory: "Dresses & Skirts",
    badge: "Holiday Velvet Pick",
    price: 56.99,
    originalPrice: 69.99,
    rating: 4.4,
    reviewsCount: 768,
    image: "assets/products/maxigerui-velvet-maxi-dress-army-green.jpg",
    tags: ["Amazon Fashion", "Velvet Dress", "Holiday Dress", "Christmas Party Dress", "Wedding Guest Dress"],
    shortDesc: "An army green pleated velvet maxi dress with a V-neckline, puff sleeves and gathered empire waist — $56.99, rated 4.4 by 768 Amazon buyers, sizes S–2XL.",
    features: [
      "Pleated army green velvet (95% polyester, 5% spandex) with soft sheen and slight stretch",
      "V-neckline, short puff sleeves and gathered empire waist over a flowing A-line maxi skirt",
      "Sizes S–2XL; brand describes the fit as true to size, including postpartum wear",
      "4.4 stars from 768 Amazon buyers — rated 8.8/10 on pricehistory.app",
      "At $56.99 it is 19% below the $69.99 list price; machine washable, wrinkle-resistant velvet"
    ],
    amazonLink: "https://www.amazon.com/dp/B0FKBFQ9H2/?tag=likeefashionh-20"
  },
  {
    id: "sam-edelman-lucca-loafers-french-burgundy",
    asin: "B0CTJ68THF",
    title: "Sam Edelman Lucca Loafers — French Burgundy Croc, Gold Horsebit",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Quiet Luxury Loafer",
    price: 86.27,
    originalPrice: 150.00,
    rating: 4.4,
    reviewsCount: 111,
    image: "assets/products/sam-edelman-lucca-loafers-french-burgundy.jpg",
    tags: ["Amazon Fashion", "Burgundy Loafers", "Croc Loafers", "Quiet Luxury Shoes", "Work Flats"],
    shortDesc: "French burgundy croc-embossed loafers with gold horsebit hardware and a 0.375-inch flat heel — $86.27 (was $150.00), rated 4.4 by 111 Amazon buyers.",
    features: [
      "French burgundy croc-embossed finish with gold horsebit hardware and side ruching",
      "Slip-on almond toe with a 0.375-inch flat heel — office polish you can walk in all day",
      "The tailoring-capsule finisher for blazers, tailored trousers and dark straight-leg denim",
      "4.4 stars from 111 Amazon buyers — rated 8.8/10 on pricehistory.app",
      "At $86.27 it is 42% below the $150.00 earlier Amazon price, checked December 17, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B0CTJ68THF/?tag=likeefashionh-20"
  },
  {
    id: "kopari-hydrating-body-wash",
    asin: "B08HNJX4Z2",
    title: "Kopari Hydrating Body Wash — Coconut",
    category: "women",
    subCategory: "Bath & Body",
    badge: "Self-Care Gift Pick",
    price: 16.00,
    rating: 4.5,
    reviewsCount: 1408,
    image: "assets/products/kopari-hydrating-body-wash.jpg",
    tags: ["Amazon Beauty", "Christmas Gifts", "Self-Care", "Body Wash", "Gift Idea"],
    shortDesc: "A coconut-based hydrating body wash — the $16.00 self-care gift that needs no size guessing, rated 4.5 by 1,408 Amazon buyers.",
    features: [
      "Coconut-based hydrating body wash from Kopari",
      "4.5 stars from 1,408 Amazon ratings; in stock when checked December 17, 2026",
      "No size or shade guessing — an easy, low-risk gift",
      "Pairs with the Kopari Coconut Deodorant for a $32 self-care bundle"
    ],
    amazonLink: "https://www.amazon.com/dp/B08HNJX4Z2/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "kopari-coconut-deodorant",
    asin: "B07Z38WSTT",
    title: "Kopari Coconut Deodorant",
    category: "women",
    subCategory: "Bath & Body",
    badge: "Self-Care Gift Pick",
    price: 16.00,
    rating: 0,
    reviewsCount: 0,
    image: "assets/products/kopari-coconut-deodorant.jpg",
    tags: ["Amazon Beauty", "Christmas Gifts", "Self-Care", "Deodorant", "Stocking Stuffers"],
    shortDesc: "A coconut-based deodorant and stocking-size self-care upgrade — $16.00, in stock when checked December 17, 2026. Check the live rating on Amazon.",
    features: [
      "Coconut-based deodorant from Kopari",
      "Stocking-size everyday upgrade at $16.00; in stock when checked December 17, 2026",
      "No size guessing — bundles with the Kopari body wash for a $32 self-care gift",
      "Check the current rating on the Amazon listing before ordering"
    ],
    amazonLink: "https://www.amazon.com/dp/B07Z38WSTT/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  }
,
  {
    id: "dream-pairs-silver-ballet-flats-bow",
    asin: "B0D228CLH4",
    title: "DREAM PAIRS Silver Ballet Flats — Bow Round-Toe Dress Flats",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "NYE Party Flat",
    price: 16.99,
    originalPrice: 36.99,
    rating: 4.2,
    reviewsCount: 713,
    image: "assets/products/dream-pairs-silver-ballet-flats-bow.jpg",
    tags: ["Ballet Flats", "Silver Shoes", "New Years Eve", "Party Shoes", "Stocking Stuffers", "Quiet Luxury"],
    shortDesc: "Silver metallic bow ballet flats with arch support — $16.99, rated 4.2 by 713 Amazon buyers when checked December 29, 2026. The comfortable NYE party flat for velvet and sequin dresses.",
    features: [
      "Silver round-toe ballet flat with pleated bow detail",
      "Cushioned insole with arch support and anti-slip outsole",
      "$16.99 checked December 29, 2026 (list $36.99 on the tracked listing)",
      "Pairs with velvet midi dresses, satin slips and tailored trousers"
    ],
    amazonLink: "https://www.amazon.com/dp/B0D228CLH4/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "amazon-essentials-black-v-neck-cardigan",
    asin: "B07QF66XDD",
    title: "Amazon Essentials Black V-Neck Cardigan — Lightweight Button Sweater",
    category: "women",
    subCategory: "Knitwear",
    badge: "Capsule Staple",
    price: 16.89,
    rating: 4.3,
    reviewsCount: 25973,
    image: "assets/products/amazon-essentials-black-v-neck-cardigan.jpg",
    tags: ["Cardigan", "Amazon Essentials", "Capsule Wardrobe", "Quiet Luxury", "Layering", "Stocking Stuffers"],
    shortDesc: "The black V-neck button cardigan every capsule wardrobe repeats — $16.89, rated 4.3 by 25,973 Amazon buyers when checked December 29, 2026.",
    features: [
      "Lightweight cotton-blend knit, regular fit, ribbed cuffs and hem",
      "Button-front V-neck layers over satin skirts, dresses and tees",
      "OEKO-TEX STANDARD 100 certified per the listing",
      "$16.89 checked December 29, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B07QF66XDD/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  }
,
  {
    id: "dream-pairs-nude-ballet-flats",
    asin: "B0BLNJ2B93",
    title: "DREAM PAIRS Nude Ballet Flats — Round-Toe Dress Flats",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Bestseller Flat",
    price: 31.99,
    originalPrice: 36.99,
    rating: 4.2,
    reviewsCount: 4182,
    image: "assets/products/dream-pairs-nude-ballet-flats.jpg",
    tags: ["Ballet Flats", "Nude Shoes", "Work Shoes", "Quiet Luxury", "Capsule Wardrobe", "Dress Flats"],
    shortDesc: "The nude round-toe ballet flat that goes with everything — $31.99, rated 4.2 by 4,182 Amazon buyers when checked December 30, 2026. Thick foam insole for all-day work and dress wear.",
    features: [
      "Nude PU round-toe ballet flat with minimalist, goes-with-everything styling",
      "Thick foam insole and padded back heel to reduce chafing",
      "Slip-resistant TPR outsole for office, dress and everyday wear",
      "$31.99 checked December 30, 2026 (list $36.99 on the tracked listing)"
    ],
    amazonLink: "https://www.amazon.com/dp/B0BLNJ2B93/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "chunli-cream-woven-evening-clutch",
    asin: "B0DRFP3ZYB",
    title: "CHUNLI Cream Woven Evening Clutch — Gold Branch Clasp Bag",
    category: "bags",
    subCategory: "Evening Bags",
    badge: "NYE Pick",
    price: 31.99,
    originalPrice: 39.99,
    rating: 4.3,
    reviewsCount: 319,
    image: "assets/products/chunli-cream-woven-evening-clutch.jpg",
    tags: ["Evening Clutch", "Woven Bag", "Wedding Guest", "Quiet Luxury", "Party Bag"],
    shortDesc: "The cream woven hard-case clutch with a gold branch clasp — $31.99, rated 4.3 by 319 Amazon buyers when checked December 30, 2026. Detachable chain strap for clutch, shoulder or crossbody carry.",
    features: [
      "Cream diagonal woven hard case with gold branch-shaped clasp",
      "Detachable chain strap for clutch, shoulder or crossbody wear",
      "Structured interior for phone, keys, cards and makeup",
      "$31.99 checked December 30, 2026 (list $39.99 on the tracked listing)"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DRFP3ZYB/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "kendra-scott-elisa-emerald-pendant-necklace",
    asin: "B07JGQ97NX",
    title: "Kendra Scott Elisa Pendant Necklace — Emerald Cat's Eye, Rhodium",
    category: "jewelry",
    subCategory: "Necklaces",
    badge: "Gift Pick",
    price: 60.00,
    rating: 4.6,
    reviewsCount: 25007,
    image: "assets/products/kendra-scott-elisa-emerald-pendant-necklace.jpg",
    tags: ["Pendant Necklace", "Emerald Necklace", "Gift For Her", "Quiet Luxury", "Evening Jewelry"],
    shortDesc: "The emerald cat's eye Elisa pendant on a fine rhodium chain — $60.00, rated 4.6 by 25,007 Amazon buyers when checked December 30, 2026. Arrives in a branded gift box with jewelry bag.",
    features: [
      "Emerald cat's eye oval pendant in a beaded rhodium frame",
      "15-inch chain with 2-inch extender",
      "Branded gift box and jewelry bag included",
      "$60.00 checked December 30, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B07JGQ97NX/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "grace-stella-holiday-greeting-cards-eye-patches-3-pack",
    asin: "B0HFRQH4X5",
    title: "grace & stella Holiday Greeting Cards with Under Eye Patches — 3 Pack",
    category: "women",
    subCategory: "Beauty Gifts",
    badge: "Gift Pick",
    price: 9.95,
    rating: 4.5,
    reviewsCount: 179,
    image: "assets/products/grace-stella-holiday-greeting-cards-eye-patches-3-pack.jpg",
    tags: ["Holiday Gift", "Eye Patches", "Stocking Stuffer", "Gift For Her", "Self Care"],
    shortDesc: "Three festive greeting cards, each hiding a pair of gold Energizing Eye Masks — $9.95, rated 4.5 with 179 Amazon ratings when checked December 31, 2026. Pink envelopes and heart stickers included.",
    features: [
      "3 holiday greeting cards, each with a pair of gold Energizing Eye Masks inside",
      "Blank inside for a personal message; pink envelopes and heart stickers included",
      "Vegan and cruelty-free under-eye patches for a 15-minute refresh",
      "$9.95 checked December 31, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B0HFRQH4X5/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
   },
  {
    id: "ododos-waffle-knit-straight-leg-pants-pink",
    asin: "B0HLDWWGY3",
    title: "ODODOS Waffle Knit Straight Leg Pants — Blush Pink",
    category: "women",
    subCategory: "Lounge Pants",
    badge: "Cozy Pick",
    price: 44.98,
    rating: 5.0,
    reviewsCount: 12,
    image: "assets/products/ododos-waffle-knit-straight-leg-pants-pink.jpg",
    tags: ["Waffle Knit Pants", "Lounge Pants", "Straight Leg", "Travel Outfit", "Cozy"],
    shortDesc: "Heavyweight 325g waffle knit straight-leg lounge pants with drawstring high-rise waist and side pockets — $44.98, 5-star rated with 12 Amazon ratings when checked December 31, 2026.",
    features: [
      "Heavyweight 325g/m² textured waffle knit, soft with gentle stretch",
      "High-rise elastic waistband with adjustable drawstring; slanted side pockets",
      "Relaxed straight leg, 29-inch inseam, clean drape over sneakers",
      "$44.98 checked December 31, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B0HLDWWGY3/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "lovevook-leopard-croc-embossed-laptop-tote",
    asin: "B0HNNJF9KK",
    title: "LOVEVOOK Leopard Laptop Tote — Croc-Embossed Vegan Leather Work Bag",
    category: "bags",
    subCategory: "Work Totes",
    badge: "Work Bag Pick",
    price: 49.99,
    originalPrice: 59.99,
    rating: 4.5,
    reviewsCount: 8,
    image: "assets/products/lovevook-leopard-croc-embossed-laptop-tote.jpg",
    tags: ["Leopard Tote", "Laptop Bag", "Work Bag", "Vegan Leather", "Cup Holder"],
    shortDesc: "Leopard, but polished — the LOVEVOOK vegan-leather laptop tote with black croc-embossed trim, dual carry handles and a cup holder. $49.99, checked December 31, 2026; 8 early Amazon ratings.",
    features: [
      "Leopard print with glossy black croc-embossed vegan-leather trim and gold turn-lock",
      "Rotatable dual handles for handbag or shoulder-tote carry",
      "Roomy interior for laptop and daily essentials, with cup holder",
      "$49.99 checked December 31, 2026 (list $59.99 on the tracked listing)"
    ],
    amazonLink: "https://www.amazon.com/dp/B0HNNJF9KK/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "zaful-wrap-sweater-tie-front-cropped-cardigan",
    asin: "B0H79K57L7",
    title: "ZAFUL Wrap Sweater — Tie-Front Cropped Cardigan with Lantern Sleeves",
    category: "tops",
    subCategory: "Cardigans",
    badge: "Ballet Wrap Pick",
    price: 27.99,
    rating: 4.3,
    reviewsCount: 63,
    image: "assets/products/zaful-wrap-sweater-tie-front-cropped-cardigan.jpg",
    tags: ["Wrap Sweater", "Tie Front Cardigan", "Lantern Sleeve", "Cropped Cardigan", "Ballet Style"],
    shortDesc: "Ballet-inspired wrap cardigan with deep V neckline, adjustable side tie and lantern sleeves — $39.99, checked December 31, 2026; 63 Amazon ratings.",
    features: [
      "Overlapping wrap front with deep V neckline and adjustable side tie",
      "Lantern sleeves with ribbed cuffs; cropped length for high-rise bottoms",
      "Soft knit in solid, argyle and floral options",
      "$39.99 checked December 31, 2026"
    ],
    amazonLink: "https://www.amazon.com/dp/B0H79K57L7/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "project-cloud-foamy-genuine-leather-clogs-chocolate-suede",
    asin: "B0DHSW6LT8",
    title: "Project Cloud Foamy Clogs — Genuine Leather Slip-On Mules, Chocolate Suede",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Walk-on-Clouds Pick",
    price: 44.90,
    rating: 4.1,
    reviewsCount: 2064,
    image: "assets/products/project-cloud-foamy-genuine-leather-clogs-chocolate-suede.jpg",
    tags: ["Leather Clogs", "Slip-On Mules", "Memory Foam Shoes", "Chocolate Suede", "Comfort Shoes"],
    shortDesc: "Genuine-leather slip-on clogs with a plush memory-foam footbed, arch support and polished penny strap in chocolate suede — $44.90, checked December 31, 2026; 4.1 stars from 2,064 Amazon ratings.",
    features: [
      "100% genuine leather upper in chocolate suede with a penny-strap finish",
      "Plush memory-foam insole with built-in arch support for all-day comfort",
      "Water-resistant finish and non-slip rubber outsole, indoors and out",
      "$44.90 checked December 31, 2026; 4.1 stars from 2,064 Amazon ratings"
    ],
    amazonLink: "https://www.amazon.com/dp/B0DHSW6LT8/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "musshoe-red-pointed-toe-mule-flats",
    asin: "B09FGXGKMP",
    title: "MUSSHOE Red Pointed Toe Mule Flats — Backless Slip-On Loafers",
    category: "shoes",
    subCategory: "Shoes & Boots",
    badge: "Valentine Pick",
    price: 33.29,
    originalPrice: 36.99,
    rating: 4.1,
    reviewsCount: 4692,
    image: "assets/products/musshoe-red-pointed-toe-mule-flats.jpg",
    tags: ["Red Mules", "Pointed Toe Flats", "Backless Loafers", "Valentine Shoes", "Quiet Luxury"],
    shortDesc: "Vivid red pointed-toe backless mule flats with a cushioned insole — $33.29, rated 4.1 by 4,692 Amazon buyers when checked December 31, 2026. The one-color pop for cream trousers and dark denim.",
    features: [
      "Pointed-toe backless slip-on mule in vivid red with a flat sole",
      "Lightweight cushioned insole and breathable lining for sockless wear",
      "Pairs with tailored trousers, jeans, skirts and little black dresses",
      "$33.29 checked December 31, 2026 (list $36.99 on the tracked listing)"
    ],
    amazonLink: "https://www.amazon.com/dp/B09FGXGKMP/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "v-for-city-plus-size-built-in-bra-tank-apricot",
    asin: "B0F48354ML",
    title: "V FOR CITY Plus Size Built-In Bra Tank Top — Apricot Peach Camisole",
    category: "women",
    subCategory: "Tops & Basics",
    badge: "Plus-Size Basic",
    price: 18.99,
    originalPrice: 23.99,
    rating: 4.4,
    reviewsCount: 107,
    image: "assets/products/v-for-city-plus-size-built-in-bra-tank-apricot.jpg",
    tags: ["Plus Size Tank", "Built-In Bra Camisole", "Layering Basic", "Capsule Wardrobe", "Quiet Luxury"],
    shortDesc: "Plus-size cotton camisole in apricot peach with a removable padded built-in bra and wide adjustable straps — $18.99, rated 4.4 by 107 Amazon buyers when checked December 31, 2026.",
    features: [
      "Soft stretchy cotton with a sweetheart V-neckline and wide adjustable straps",
      "Removable padded built-in bra with elastic underbust band for light support",
      "Made for layering under blazers, cardigans, shirts and sweaters",
      "$18.99 checked December 31, 2026 (list $23.99 on the tracked listing)"
    ],
    amazonLink: "https://www.amazon.com/dp/B0F48354ML/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "graswe-dusty-blue-loose-fit-plus-size-blazer",
    asin: "B0B8653DHH",
    title: "GRASWE Dusty Blue Loose-Fit Blazer — Plus-Size Open-Front Work Jacket",
    category: "women",
    subCategory: "Blazers & Tailoring",
    badge: "Tailoring Pick",
    price: 38.99,
    rating: 4.2,
    reviewsCount: 83,
    image: "assets/products/graswe-dusty-blue-loose-fit-plus-size-blazer.jpg",
    tags: ["Plus Size Blazer", "Dusty Blue Blazer", "Work Outfit", "Capsule Wardrobe", "Quiet Luxury"],
    shortDesc: "Plus-size loose-fit blazer in dusty blue with wide notched lapels, open front and white turned-back cuffs — $38.99, rated 4.2 by 83 Amazon buyers when checked January 1, 2027.",
    features: [
      "Loose, relaxed fit with wide notched lapels and an open front",
      "Two dark front buttons and white turned-back cuffs for a crisp finish",
      "Plus-size cut made for work, jeans, dresses and capsule wardrobes",
      "$38.99 checked January 1, 2027; 4.2 stars from 83 Amazon ratings"
],
    amazonLink: "https://www.amazon.com/dp/B0B8653DHH/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "g4free-slate-gray-fleece-lined-wide-leg-pants",
    asin: "B0FHHQTCLK",
    title: "G4Free Fleece-Lined Wide-Leg Pants — Slate Gray Winter Work Trousers",
    category: "women",
    subCategory: "Trousers & Athleisure",
    badge: "Winter Work Pick",
    price: 39.99,
    rating: 4.0,
    reviewsCount: 706,
    image: "assets/products/g4free-slate-gray-fleece-lined-wide-leg-pants.jpg",
    tags: ["Wide Leg Pants", "Fleece Lined Trousers", "Winter Workwear", "Athleisure", "Quiet Luxury"],
    shortDesc: "Fleece-lined high-waisted wide-leg trousers in slate gray with side pockets and four-way stretch — $39.99, rated 4.0 by 706 Amazon buyers when checked January 1, 2027.",
    features: [
      "Thermal fleece lining inside a smooth, dressy wide-leg silhouette",
      "High waist, flat front and two functional side pockets",
      "Four-way stretch, moisture-wicking fabric for work and travel",
      "$39.99 checked January 1, 2027 (a 10% coupon was shown on the tracked listing); 4.0 stars from 706 Amazon ratings"
],
    amazonLink: "https://www.amazon.com/dp/B0FHHQTCLK/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "levis-ribcage-straight-full-length-jeans",
    asin: "B0D3SMQHCW",
    title: "Levi's Ribcage Straight Full Length Jeans — Super High Rise Dark Wash Denim",
    category: "women",
    subCategory: "Denim",
    badge: "Capsule Denim Pick",
    price: 59.99,
    originalPrice: 84.95,
    rating: 4.2,
    reviewsCount: 217,
    image: "assets/products/levis-ribcage-straight-full-length-jeans.jpg",
    tags: ["Straight Leg Jeans", "High Rise Denim", "Capsule Wardrobe", "Quiet Luxury"],
    shortDesc: "Super high-rise straight-leg full-length jeans in a medium-dark wash, slim through hip and thigh — $59.99, rated 4.2 by 217 Amazon buyers when checked January 2, 2027.",
    features: [
      "Super high 12⅛-inch rise for a defined, tucked-in waistline",
      "Straight full-length leg, slim through hip and thigh",
      "Classic five-pocket stretch denim; inseams short, 32 and 34",
      "$59.99 checked January 2, 2027 (price varies by size and color); 4.2 stars from 217 Amazon ratings"
],
    amazonLink: "https://www.amazon.com/dp/B0D3SMQHCW/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  },
  {
    id: "anrabess-light-khaki-barrel-wide-leg-cropped-trousers",
    asin: "B0HG55QKQF",
    title: "ANRABESS Light Khaki Barrel Wide-Leg Cropped Trousers — Elastic Waist Palazzo Pants",
    category: "women",
    subCategory: "Trousers",
    badge: "Under $20 Pick",
    price: 19.99,
    originalPrice: 29.99,
    rating: 4.6,
    reviewsCount: 3251,
    image: "assets/products/anrabess-light-khaki-barrel-wide-leg-cropped-trousers.jpg",
    tags: ["Wide Leg Trousers", "Barrel Pants", "Elastic Waist", "Capsule Wardrobe", "Quiet Luxury"],
    shortDesc: "Light khaki wide-leg barrel cropped trousers with smocked elastic waist and side pockets, sizes S to XXL — $19.99, rated 4.6 by 3,251 Amazon buyers when checked January 2, 2027.",
    features: [
      "Smocked elastic waistband — tailored look, pull-on comfort",
      "Wide barrel leg cropped above the ankle with hem seam detail",
      "Side cargo pockets; sizes S(4-6) through XXL(20-22)",
      "$19.99 checked January 2, 2027; 4.6 stars from 3,251 Amazon ratings"
],
    amazonLink: "https://www.amazon.com/dp/B0HG55QKQF/?tag=lookiqmain-20&linkCode=ogi&th=1&psc=1"
  }

];

/**
 * Rebuild every stored product link with the current page section's tracking ID,
 * so direct amazonLink renders (cards, quick view, bundles) carry the right tag too.
 * Stored amazonLink values are kept tag-free in this file on purpose.
 */
PRODUCTS.forEach(function (product) {
  if (product.asin) {
    product.amazonLink = getAffiliateLink(product.asin, product.amazonLink);
  } else if (product.amazonLink && !/[?&]tag=/.test(product.amazonLink)) {
    product.amazonLink += (product.amazonLink.includes("?") ? "&" : "?") + "tag=" + getAffiliateTag();
  }
});

/**
 * Curated "Shop The Look" Outfits (High Conversion Multi-Item Bundles)
 */
const OUTFITS = [
  {
    id: "outfit-resort-01",
    title: "The Amalfi Coast Resort & Beach Edit",
    tag: "Trending Resort",
    description: "Chic Mediterranean resort ensemble featuring Amazon's #1 viral tummy control cutout swimsuit, breezy linen beach shirt, woven straw tote, and UV sun hat.",
    image: "assets/outfit-amalfi-resort.webp",
    items: [
      {
        name: "Eomenie Tummy Control Cutout One-Piece Swimsuit",
        category: "Swimwear",
        price: "$36.99",
        asin: "B09NY52NP7",
        amazonLink: getAffiliateLink("B09NY52NP7")
      },
      {
        name: "Ekouaer Swimsuit Beach Dress Shirt Cover-Up",
        category: "Cover-Up",
        price: "$16.14",
        asin: "B0GY34D6CM",
        amazonLink: getAffiliateLink("B0GY34D6CM")
      },
      {
        name: "FURTALK Foldable Wide-Brim Straw UV Sun Hat",
        category: "Sun Hat",
        price: "$27.99",
        asin: "B0852HCQ18",
        amazonLink: getAffiliateLink("B0852HCQ18")
      },
      {
        name: "Womens Large Straw Summer Beach Shoulder Tote",
        category: "Beach Bag",
        price: "$19.59",
        asin: "B07Q7ZJQ5V",
        amazonLink: getAffiliateLink("B07Q7ZJQ5V")
      }
    ]
  },
  {
    id: "outfit-01",
    title: "The Manhattan Quiet Luxury Look",
    tag: "Trending",
    description: "An effortless blend of tailored oversized trench coat, pleated wide-leg trousers, clean minimal white sneakers, and a slouchy vegan leather bag.",
    image: "assets/outfit-manhattan-trench.webp",
    items: [
      {
        name: "Farktop Oversized Long Double-Breasted Trench Coat",
        category: "Coat",
        price: "$39.99",
        asin: "B0CCJF2N2B",
        amazonLink: getAffiliateLink("B0CCJF2N2B")
      },
      {
        name: "NIMIN High-Waisted Wide Leg Work Trouser Pants",
        category: "Pants",
        price: "$38.99",
        asin: "B0DHRD1LWQ",
        amazonLink: getAffiliateLink("B0DHRD1LWQ")
      },
      {
        name: "Soft Vegan Leather Slouchy Hobo Shoulder Bag",
        category: "Bag",
        price: "$28.90",
        asin: "B0D99Q3PDV",
        amazonLink: getAffiliateLink("B0D99Q3PDV")
      },
      {
        name: "Adokoo Classic Minimalist White Leather Sneakers",
        category: "Shoes",
        price: "$21.99",
        asin: "B0CH9FJY8V",
        amazonLink: getAffiliateLink("B0CH9FJY8V")
      }
    ]
  },
  {
    id: "outfit-02",
    title: "The Autumn Weekend Chai Look",
    tag: "Cozy Autumn",
    description: "Ultra-comfortable knit batwing turtleneck paired with chunky lug sole chelsea boots, 14K gold huggie earrings, and vintage tortoise oval shades.",
    image: "assets/outfit-autumn-chai.webp",
    items: [
      {
        name: "ANRABESS Oversized Turtleneck Batwing Ribbed Knit Sweater",
        category: "Knitwear",
        price: "$39.99",
        asin: "B07XKH9K5M",
        amazonLink: getAffiliateLink("B07XKH9K5M")
      },
      {
        name: "Soda Pilot Women's Chunky Lug Sole Chelsea Booties",
        category: "Boots",
        price: "$39.98",
        asin: "B08KHXGR58",
        amazonLink: getAffiliateLink("B08KHXGR58")
      },
      {
        name: "PAVOI 14K Gold Plated Thick Huggie Hoop Earrings",
        category: "Jewelry",
        price: "$12.95",
        asin: "B08CTB2H6T",
        amazonLink: getAffiliateLink("B08CTB2H6T")
      },
      {
        name: "SOJOS Small Oval Polarized Retro Tortoise Sunglasses",
        category: "Eyewear",
        price: "$15.99",
        asin: "B0H3V41YPX",
        amazonLink: "https://www.amazon.com/dp/B0H3V41YPX&linkCode=ogi&th=1"
      }
    ]
  },
  {
    id: "outfit-03",
    title: "The Clean Urban Minimalist (Men's)",
    tag: "Men's Edit",
    description: "Modern street essentials combining a heavyweight fleece pullover hoodie, slim-fit stretch chinos, clean minimalist white leather sneakers, and a classic leather dress watch.",
    image: "assets/outfit-urban-minimalist-men.webp",
    items: [
      {
        name: "Hanes Men's Ultimate Heavyweight Fleece Pullover Hoodie",
        category: "Top",
        price: "$33.00",
        asin: "B00JUMDZTC",
        amazonLink: getAffiliateLink("B00JUMDZTC")
      },
      {
        name: "Amazon Essentials Men's Slim-Fit Stretch Casual Chino Pant",
        category: "Bottom",
        price: "$22.60",
        asin: "B07BJKZGRR",
        amazonLink: getAffiliateLink("B07BJKZGRR")
      },
      {
        name: "FRACORA Men's Minimalist White Leather Tennis Sneakers",
        category: "Shoes",
        price: "$26.99",
        asin: "B0BVQC4TLH",
        amazonLink: getAffiliateLink("B0BVQC4TLH")
      },
      {
        name: "BUREI Ultra-Thin Minimalist Men's Leather Watch",
        category: "Watch",
        price: "$29.99",
        asin: "B07Q7NQ3WB",
        amazonLink: getAffiliateLink("B07Q7NQ3WB")
      }
    ]
  }
];

/**
 * Fashion Guides & Editorial Articles (SEO Magnet for Google US)
 */
const GUIDES = [
  {
    id: "dresstells-review",
    title: "Viral Review: Why This $44 Amazon Wedding Guest Dress Is Breaking TikTok",
    slug: "dresstells-review",
    date: "Trending Pick • Spring 2026",
    readTime: "4 min read",
    author: "LOOKIQ Style Editors",
    excerpt: "We tested the viral DRESSTELLS vintage tea-length cocktail dress in Classic Red. Here is why 23,000+ buyers are obsessed with its flattering A-line fit and travel-friendly stretch fabric.",
    image: "assets/dresstells-cocktail-dress.webp",
    altText: "DRESSTELLS Vintage A-Line Cocktail Dress in Classic Red Editorial Review",
    tags: ["Product Review", "Wedding Guest", "Classic Red", "Under $50"]
  },
  {
    id: "amazon-fall-capsule-wardrobe-under-150",
    title: "Best Amazon Fall Capsule Wardrobe Under $150: The 2026 Minimalist Checklist",
    slug: "amazon-fall-capsule-wardrobe-under-150",
    date: "October 2026 • Trend Report",
    readTime: "6 min read",
    author: "LOOKIQ Fashion Editors",
    excerpt: "Building a versatile, quiet luxury autumn wardrobe doesn't require high four-figure budgets. Here are 4 tested Amazon staples that create over 10 elevated looks for under $150 total.",
    image: "assets/capsule-wardrobe-guide-2026.webp",
    altText: "Best Amazon Fall Capsule Wardrobe Under 150 Dollars Minimalist Checklist",
    tags: ["Capsule Wardrobe", "Fall Fashion", "Budget Luxury", "Checklist"]
  },
  {
    id: "viral-tiktok-square-neck-bodysuit-review",
    title: "Viral TikTok Square Neck Bodysuit Review: The Ultimate $25 Skims Dupe on Amazon",
    slug: "viral-tiktok-square-neck-bodysuit-review",
    date: "September 2026 • Fit Test",
    readTime: "5 min read",
    author: "Elena Vance | Senior Stylist",
    excerpt: "Can a $25 Amazon romper really rival $80 designer shapewear? We put the QINSEN compression square-neck romper to the test for opacity, snatch contouring, and all-day comfort.",
    image: "assets/qinsen-workout-romper.webp",
    altText: "Viral TikTok Square Neck Bodysuit Review Amazon QINSEN Shapewear Romper",
    tags: ["Viral Dupes", "TikTok Fashion", "Bodysuit", "Fit Test"]
  },
  {
    id: "quiet-luxury-chic-outfit-ideas-amazon",
    title: "Quiet Luxury Chic Outfit Ideas on Amazon: How to Look Expensive on a Budget",
    slug: "quiet-luxury-chic-outfit-ideas-amazon",
    date: "Autumn 2026 • Style Guide",
    readTime: "5 min read",
    author: "LOOKIQ Curation Team",
    excerpt: "Mastering the old-money aesthetic on an Amazon budget comes down to tailored drape, neutral palettes, and refined accessories. Discover 5 chic outfit formulas tested by our editors.",
    image: "assets/outfit-manhattan-trench.webp",
    altText: "Quiet Luxury Chic Outfit Ideas on Amazon Old Money Aesthetic Guide",
    tags: ["Quiet Luxury", "Old Money", "Outfit Ideas", "Street Style"]
  },
  {
    id: "minimalist-mens-street-style-outfit-amazon",
    title: "Minimalist Men's Street Style Outfit on Amazon: 4 Clean Urban Essentials",
    slug: "minimalist-mens-street-style-outfit-amazon",
    date: "Fall 2026 • Menswear",
    readTime: "4 min read",
    author: "Marcus Thorne | Menswear Editor",
    excerpt: "Effortless urban style is built on fit and minimalism. Here are 4 affordable Amazon menswear essentials—from heavyweight fleece to slim stretch chinos—that look razor sharp.",
    image: "assets/outfit-mens-minimalist.webp",
    altText: "Minimalist Mens Street Style Outfit on Amazon Clean Urban Essentials",
    tags: ["Men's Style", "Urban Minimalist", "Capsule Wardrobe", "Streetwear"]
  },
  {
    id: "amazon-designer-bag-dupes-guide",
    title: "The Ultimate Guide to Amazon Designer Bag Dupes That Look Truly High-End",
    slug: "amazon-designer-bag-dupes-guide",
    date: "Seasonal Edit • Handbags",
    readTime: "5 min read",
    author: "LOOKIQ Accessories Desk",
    excerpt: "From soft vegan leather slouchy hobo bags to woven summer totes, we tested 25 viral Amazon bags for hardware weight, stitching durability, and scratch resistance.",
    image: "assets/slouchy-hobo-bag.webp",
    altText: "Amazon Designer Bag Dupes That Look High End Vegan Leather Slouchy Hobo Bag",
    tags: ["Designer Dupes", "Handbags", "Accessories", "Shopping Guide"]
  }
];
