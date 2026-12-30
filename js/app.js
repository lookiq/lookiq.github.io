/**
 * LOOKIQ - Application Logic & Interactive Storefront Controller
 * Handles Filtering, Search, Modals, Wishlist, and Amazon Conversion Tracking
 */

document.addEventListener("DOMContentLoaded", () => {
  // State
  let currentCategory = "all";
  let currentPriceFilter = "all";
  let currentSort = "featured";
  let searchQuery = "";
  let currentPage = 1;
  const itemsPerPage = 12;
  let searchDebounceTimer = null;
  let wishlist = JSON.parse(localStorage.getItem("lookiq_wishlist")) || [];
  // Shared heart icon for injected wishlist buttons (see toggle section).
  const HEART_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';

  // Parse URL Search Parameters (Sitelinks Searchbox & Deep Linking)
  const initialUrlParams = new URLSearchParams(window.location.search);
  const paramSearch = initialUrlParams.get("s") || initialUrlParams.get("search") || initialUrlParams.get("q");
  if (paramSearch && paramSearch.trim()) {
    searchQuery = paramSearch.trim();
  }

  // DOM Elements
  const productsGrid = document.getElementById("products-grid");
  const outfitsGrid = document.getElementById("outfits-grid");
  const guidesGrid = document.getElementById("guides-grid");
  const categoryTabs = document.querySelectorAll(".tab-btn");
  const searchInput = document.getElementById("search-input");
  const searchClearBtn = document.getElementById("search-clear-btn");
  const priceFilter = document.getElementById("price-filter");
  const sortSelect = document.getElementById("sort-select");
  const wishlistCounter = document.getElementById("wishlist-counter");
  const quickViewModal = document.getElementById("quickview-modal");
  const outfitModal = document.getElementById("outfit-modal");
  const modalCloseButtons = document.querySelectorAll(".modal-close-btn");

  // Site base path ("" at root, "../" inside products/ and guides/), derived
  // from this script's own <script> tag so links/images built in JS resolve
  // correctly from any folder depth.
  const SITE_BASE = (() => {
    const tag = document.querySelector('script[src*="js/app.js"]');
    if (!tag) return "";
    const srcAttr = tag.getAttribute("src") || "";
    const idx = srcAttr.indexOf("js/app.js");
    return idx > 0 ? srcAttr.slice(0, idx) : "";
  })();

  // Lazily load the catalogue (js/data.js) on pages that carry the header
  // search/wishlist buttons without loading data.js themselves.
  let catalogPromise = null;
  function ensureCatalog() {
    if (typeof PRODUCTS !== "undefined") return Promise.resolve(true);
    if (!catalogPromise) {
      catalogPromise = new Promise(resolve => {
        const s = document.createElement("script");
        s.src = SITE_BASE + "js/data.js?v=8.3";
        s.onload = () => resolve(typeof PRODUCTS !== "undefined");
        s.onerror = () => resolve(false);
        document.head.appendChild(s);
      });
    }
    return catalogPromise;
  }

  function siteUrl(path) { return SITE_BASE + path; }
  function productThumb(p) { return SITE_BASE + thumbSrc(p.image); }
  function productImg(p) {
    if (!p.image) return "";
    return p.image.startsWith("http") ? p.image : SITE_BASE + p.image;
  }

  function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>"']/g, m => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  // Lightweight thumbnail for card grids (600px WebP, ~25KB). Falls back to
  // the full image via onerror if a thumbnail is missing (e.g. new products).
  function thumbSrc(src) {
    if (!src || src.startsWith('http')) return src;
    const base = src.split('/').pop().replace(/\.(jpg|jpeg|png|webp)$/i, '');
    return `assets/thumbs/${base}.webp`;
  }

  function getCategoryName(cat) {
    const map = {
      'all': 'All Finds',
      'under25': 'Under $25',
      'women': "Women's Fashion",
      'men': "Men's Fashion",
      'shoes': 'Shoes & Footwear',
      'accessories': 'Bags & Jewelry',
      'dupes': 'Viral Dupes'
    };
    return map[cat] || cat;
  }

  function matchCategory(product, cat) {
    if (cat === "all") return true;
    if (cat === "under25") return product.price <= 25;
    if (cat === "women") {
      return product.category === "women" ||
             (product.category !== "men" && (!product.tags || !product.tags.includes("Men")));
    }
    if (cat === "men") {
      return product.category === "men" ||
             (product.tags && product.tags.some(t => t.toLowerCase().includes("men"))) ||
             (product.id && product.id.includes("mens"));
    }
    if (cat === "shoes") {
      return product.category === "shoes" ||
             (product.subCategory && /shoe|boot|footwear/i.test(product.subCategory)) ||
             (product.tags && product.tags.some(t => /sneaker|boot|shoe|footwear/i.test(t)));
    }
    if (cat === "accessories") {
      return product.category === "accessories" ||
             (product.subCategory && /bag|jewelry|eyewear|hat|watch|tote/i.test(product.subCategory));
    }
    if (cat === "dupes") {
      const dupeIds = [
        "retro-oval-sunglasses", "classic-white-sneakers", "slouchy-hobo-shoulder-bag",
        "square-neck-workout-romper", "oversized-trench-coat", "vintage-cocktail-dress",
        "straw-beach-tote", "minimalist-mens-leather-watch", "mens-white-tennis-sneakers"
      ];
      return dupeIds.includes(product.id) ||
             (product.badge && product.badge.toLowerCase().includes("dupe")) ||
             (product.tags && product.tags.some(t => t.toLowerCase().includes("dupe")));
    }
    return product.category === cat;
  }

  function matchSearch(product, query) {
    if (!query) return true;
    const terms = query.toLowerCase().split(/\s+/).filter(t => t.length > 0);
    const corpus = [
      product.title || "",
      product.category || "",
      product.subCategory || "",
      (product.tags || []).join(" "),
      product.shortDesc || "",
      (product.features || []).join(" ")
    ].join(" ").toLowerCase();
    return terms.every(term => corpus.includes(term));
  }

  function matchPrice(product, price) {
    if (price === "all") return true;
    if (price === "under20") return product.price < 20;
    if (price === "under25") return product.price <= 25;
    if (price === "under30") return product.price < 30;
    if (price === "25to50") return product.price >= 25 && product.price <= 50;
    if (price === "30to60") return product.price >= 30 && product.price <= 60;
    if (price === "over50") return product.price > 50;
    if (price === "over60") return product.price > 60;
    return true;
  }

  function formatPriceLabel(priceKey) {
    const map = {
      'under20': 'Under $20',
      'under25': 'Under $25',
      'under30': 'Under $30',
      '25to50': '$25 - $50',
      '30to60': '$30 - $60',
      'over50': '$50+',
      'over60': '$60+'
    };
    return map[priceKey] || priceKey;
  }

  function updateFilterStatus(filteredCount, totalCount) {
    const countBadge = document.getElementById("filter-count-badge");
    const chipsWrap = document.getElementById("active-filter-chips");
    if (!countBadge) return;

    const activeFilterCount = (searchQuery ? 1 : 0) +
                              (currentCategory !== "all" ? 1 : 0) +
                              (currentPriceFilter !== "all" ? 1 : 0) +
                              (currentSort !== "featured" ? 1 : 0);

    countBadge.innerHTML = `
      <span class="filter-count-micro-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </span>
      <span class="count-text-wrap">
        <span>Showing</span>
        <span class="count-pill-highlight"><strong>${filteredCount}</strong> of ${totalCount}</span>
        <span class="count-suffix">Curated Finds</span>
      </span>
    `;

    if (chipsWrap) {
      let html = "";
      if (searchQuery) {
        html += `
          <span class="filter-chip filter-chip-search">
            <span class="chip-micro-icon">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
            <span class="chip-label">Search:</span>
            <span class="chip-val">&ldquo;${escapeHtml(searchQuery)}&rdquo;</span>
            <button class="filter-chip-remove" onclick="clearSearch()" aria-label="Remove search filter" title="Clear search">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </span>
        `;
      }
      if (currentCategory !== "all") {
        html += `
          <span class="filter-chip filter-chip-category">
            <span class="chip-micro-icon">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
            </span>
            <span class="chip-label">Category:</span>
            <span class="chip-val">${getCategoryName(currentCategory)}</span>
            <button class="filter-chip-remove" onclick="setCategory('all')" aria-label="Clear category filter" title="Clear category">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </span>
        `;
      }
      if (currentPriceFilter !== "all") {
        html += `
          <span class="filter-chip filter-chip-price">
            <span class="chip-micro-icon">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </span>
            <span class="chip-label">Price:</span>
            <span class="chip-val">${formatPriceLabel(currentPriceFilter)}</span>
            <button class="filter-chip-remove" onclick="setPrice('all')" aria-label="Clear price filter" title="Clear price">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </span>
        `;
      }
      if (activeFilterCount >= 2) {
        html += `
          <button class="btn-reset-all" onclick="resetFilters()" title="Reset all filters and view full collection">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
              <path d="M3 3v5h5"></path>
            </svg>
            <span>Reset All</span>
          </button>
        `;
      }
      chipsWrap.innerHTML = html;
    }
  }

  // Initialize
  updateWishlistCount();
  renderProducts();
  renderOutfits();
  renderGuides();
  initTrendingTicker();
  initHeaderScrollState();
  initTrustBadge();
  initSpotlightSearch();
  initWishlistNav();
  initPdpWishlistButton();
  initStaticWishlistHearts();
  syncWishlistButtons();
  setupEventListeners();
  handleDeepLink();
  window.addEventListener("hashchange", handleDeepLink);

  // Display category for the v5 card anatomy — derived from the product
  // title at render time; catalog data in data.js is never modified.
  // Rule order matters (2026-12-18 correctness pass): sleepwear before
  // pants/tops (pajama set with long pants), clutch/gloves before
  // tops/knitwear (TINDTOP clutch, knit gloves), dress before jacket
  // (two-piece dress with jacket), word-boundary "dress"/"top" so
  // "dressy" tops and brand names like TINDTOP don't miscategorize.
  function displayCategory(product) {
    const t = (product.title || "").toLowerCase();
    const sub = product.subCategory || "";
    if (/\bwatch\b/.test(t)) return "Watches";
    if (/necklace|earring|hoop|huggie|pendant|bracelet/.test(t)) return "Jewelry";
    if (/boot|sneaker|shoe|loafer|heel|sandal|stiletto/.test(t) || /footwear|shoes|boots/i.test(sub)) return "Shoes & Boots";
    if (/pajama|lounge|nightshirt|sleepwear|thermal|underwear|\bbra\b/.test(t)) return "Loungewear";
    if (/swim|cover-up|coverup/.test(t)) return "Swim & Cover-Ups";
    if (/clutch|\bbag\b|tote|crossbody|purse|handbag|satchel|sunglasses|gloves/.test(t)) return "Bags & Accessories";
    if ((/\bdress(es)?\b|skirt|romper|jumpsuit/.test(t)) && !/dress pants|dress shirt/.test(t)) return "Dresses & Skirts";
    if (/coat|jacket|trench|shacket|blazer/.test(t)) return "Coats & Jackets";
    if (/cardigan|sweater|knit/.test(t)) return "Sweaters & Cardigans";
    if (/scarf|belt|\bhat\b|shawl|pashmina/.test(t)) return "Bags & Accessories";
    if (/legging|\bpants?\b|chino|jeans|trouser|tights/.test(t)) return "Pants & Bottoms";
    if (/\btops?\b|\btee\b|shirt|blouse|tank|tunic|hoodie|sweatshirt/.test(t)) return "Tops & Tees";
    const subMap = {
      "Dresses": "Dresses & Skirts", "Skirts": "Dresses & Skirts",
      "Bags": "Bags & Accessories", "Accessories": "Bags & Accessories",
      "Eyewear": "Bags & Accessories", "Hats": "Bags & Accessories",
      "Gloves & Accessories": "Bags & Accessories", "Belts & Accessories": "Bags & Accessories",
      "Scarves & Wraps": "Bags & Accessories",
      "Sleepwear": "Loungewear", "Sleepwear & Lounge": "Loungewear", "Basics & Loungewear": "Loungewear",
      "Sweaters": "Sweaters & Cardigans", "Knitwear & Sweaters": "Sweaters & Cardigans",
      "Outerwear": "Coats & Jackets", "Blazers": "Coats & Jackets", "Blazers & Jackets": "Coats & Jackets",
      "Tops": "Tops & Tees", "Tops & Blouses": "Tops & Tees",
      "Bottoms": "Pants & Bottoms",
      "Swimwear": "Swim & Cover-Ups", "Cover-Ups": "Swim & Cover-Ups",
      "Necklaces": "Jewelry"
    };
    return subMap[sub] || sub || "Curated Finds";
  }

  // Honesty guards (2026-12-18): a product with no verified rating
  // (rating 0/missing, e.g. Kopari deodorant) shows a neutral "New pick"
  // label instead of 0.0 stars, and a was-price only renders when it is
  // genuinely higher than the current price.
  function hasRating(product) { return product.rating > 0; }
  function wasPrice(product) {
    return (product.originalPrice && product.originalPrice > product.price) ? product.originalPrice : null;
  }

  /**
   * Render Product Cards
   */
  function renderProducts() {
    if (!productsGrid) return;

    let filtered = PRODUCTS.filter(product => {
      return matchCategory(product, currentCategory) &&
             matchSearch(product, searchQuery) &&
             matchPrice(product, currentPriceFilter);
    });

    // Apply sorting
    if (currentSort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (currentSort === "reviews") {
      filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
    } else if (currentSort === "featured" && window.location.pathname.includes("shop")) {
      // Shop default view: newest first. Daily products are appended at the
      // end of PRODUCTS, so reverse catalog order keeps the newest finds on
      // top automatically — today and for every future daily addition.
      filtered.sort((a, b) => PRODUCTS.indexOf(b) - PRODUCTS.indexOf(a));
    }

    const paginationContainer = document.getElementById("pagination-container");

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div class="empty-catalog-card">
          <div class="empty-catalog-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <h3 class="empty-catalog-title">No Fashion Finds Matched</h3>
          <p class="empty-catalog-desc">
            We couldn't find any pieces matching <strong>&ldquo;${escapeHtml(searchQuery || getCategoryName(currentCategory))}&rdquo;</strong> in this filter range.
          </p>
          <button class="btn-primary" onclick="resetFilters()">Clear Filters &amp; View All</button>
        </div>
      `;
      if (paginationContainer) paginationContainer.innerHTML = "";
      updateFilterStatus(0, PRODUCTS.length);
      return;
    }

    updateFilterStatus(filtered.length, PRODUCTS.length);

    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    if (currentPage > totalPages) {
      currentPage = 1;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    const paginated = filtered.slice(startIndex, endIndex);

    productsGrid.innerHTML = paginated.map(product => {
      const isSaved = wishlist.includes(product.id);
      const starIcons = renderStarRating(product.rating);

      return `
        <div class="product-card" id="${product.id}" data-id="${product.id}">
          <div class="product-image-wrap">
            <span class="product-badge">${product.badge}</span>
            <button class="pin-card-btn" onclick="saveToPinterest('${product.id}', event)" title="Save to Pinterest" aria-label="Save to Pinterest">
              <svg viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
              <span>Pin</span>
            </button>
            <button type="button" class="wishlist-btn ${isSaved ? 'active' : ''}" data-wishlist-id="${product.id}" aria-pressed="${isSaved ? 'true' : 'false'}" onclick="toggleWishlist('${product.id}', event)" title="${isSaved ? 'Saved to Wishlist' : 'Save to Favorites'}" aria-label="${isSaved ? 'Remove from wishlist' : 'Save to wishlist'}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <img src="${thumbSrc(product.image)}" onerror="this.onerror=null;this.src='${product.image}'" alt="${product.altText || product.title + " — Amazon fashion find, styled look"}" loading="lazy" decoding="async" width="1000" height="1150">
            <div class="quick-view-overlay">
              <button class="btn-quick-view" onclick="openQuickView('${product.id}')">Quick View</button>
            </div>
          </div>
          <div class="product-content">
            <div class="v5-cat-label">${displayCategory(product)}</div>
            ${hasRating(product) ? `<div class="product-rating">
              <div class="stars">${starIcons}</div>
              <span class="v5-rating-num">${product.rating.toFixed(1)}</span>
              <span class="reviews-count">(${product.reviewsCount.toLocaleString()})</span>
            </div>` : `<div class="product-rating"><span class="reviews-count">New pick</span></div>`}
            <h4 class="product-title" title="${product.title}"><a href="products/${product.id}" style="color: inherit; text-decoration: none;">${product.title}</a></h4>
            <div class="product-tags">
              ${product.tags.map(tag => `<span class="product-tag">${tag}</span>`).join("")}
            </div>
            <div class="price-row">
              <span class="current-price">${LOOKIQ_CONFIG.currency}${product.price.toFixed(2)}</span>
              ${wasPrice(product) ? `<span class="original-price">${LOOKIQ_CONFIG.currency}${wasPrice(product).toFixed(2)}</span>` : ""}
            </div>
            <a href="${product.amazonLink}" target="_blank" rel="nofollow sponsored noopener" class="btn-amazon-buy" onclick="trackClick('${product.id}', 'card_btn')">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
              <span>Check Price on Amazon</span>
            </a>
            <a href="products/${product.id}" class="product-view-details-link" style="display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; margin-top: 8px; padding: 7px 12px; font-size: 0.82rem; font-weight: 600; color: var(--accent-gold); border: 1px solid var(--border-gold); border-radius: var(--radius-full); transition: all 0.2s ease; text-decoration: none;">
              <span>Read Full Review &amp; Fit Guide</span> &rarr;
            </a>
          </div>
        </div>
      `;
    }).join("");

    renderPagination(totalItems, totalPages);
  }

  /**
   * Render Quiet Luxury Numbered Pagination Bar
   */
  function renderPagination(totalItems, totalPages) {
    const paginationContainer = document.getElementById("pagination-container");
    if (!paginationContainer) return;

    if (totalPages <= 1) {
      paginationContainer.innerHTML = "";
      return;
    }

    const startNum = (currentPage - 1) * itemsPerPage + 1;
    const endNum = Math.min(currentPage * itemsPerPage, totalItems);

    let pagesHtml = "";
    for (let p = 1; p <= totalPages; p++) {
      const isActive = p === currentPage ? " active" : "";
      pagesHtml += `
        <button class="page-btn${isActive}" onclick="goToProductPage(${p})" aria-label="Go to Page ${p}" ${p === currentPage ? 'aria-current="page"' : ''}>
          ${p}
        </button>
      `;
    }

    const prevDisabled = currentPage === 1 ? " disabled" : "";
    const nextDisabled = currentPage === totalPages ? " disabled" : "";

    paginationContainer.innerHTML = `
      <div class="pagination-info">
        Showing <span>${startNum}–${endNum}</span> of <span>${totalItems}</span> Curated Finds
      </div>
      <nav class="pagination-nav" aria-label="Catalog Page Navigation">
        <button class="page-btn-nav" onclick="goToProductPage(${currentPage - 1})" ${prevDisabled} aria-label="Previous Page">
          <svg class="arrow-prev" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>PREV</span>
        </button>
        ${pagesHtml}
        <button class="page-btn-nav" onclick="goToProductPage(${currentPage + 1})" ${nextDisabled} aria-label="Next Page">
          <span>NEXT</span>
          <svg class="arrow-next" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </nav>
    `;
  }

  /**
   * Jump to Specific Page & Smooth Scroll
   */
  window.goToProductPage = function(pageNumber) {
    currentPage = pageNumber;
    renderProducts();

    const catalogElem = document.getElementById("catalog");
    if (catalogElem) {
      const topOffset = catalogElem.getBoundingClientRect().top + window.pageYOffset - 85;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  /**
   * Render Lookbook / Outfit Bundles
   */
  function renderOutfits() {
    if (!outfitsGrid) return;

    outfitsGrid.innerHTML = OUTFITS.map(outfit => {
      return `
        <div class="outfit-card">
          <div class="outfit-img-wrap">
            <span class="outfit-badge">${outfit.tag}</span>
            <button class="outfit-pin-btn" onclick="saveOutfitToPinterest('${outfit.id}', event)" title="Save Look to Pinterest" aria-label="Save Look to Pinterest">
              <svg viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
              <span>Save Look</span>
            </button>
            <span class="outfit-items-count">${outfit.items.length} Pieces</span>
            <img src="${thumbSrc(outfit.image)}" onerror="this.onerror=null;this.src='${outfit.image}'" alt="${outfit.altText || outfit.title}" loading="lazy" decoding="async">
          </div>
          <div class="outfit-body">
            <h4 class="outfit-title">${outfit.title}</h4>
            <p class="outfit-desc">${outfit.description}</p>
            <p class="outfit-price">Full look: <strong>$${outfit.items.reduce((sum, item) => sum + parseFloat(String(item.price).replace('$', '')), 0).toFixed(2)}</strong> total for all ${outfit.items.length} pieces</p>
            <button class="outfit-btn" onclick="openOutfitModal('${outfit.id}')">
              <span>Shop All ${outfit.items.length} Pieces</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  /**
   * Render Editorial Guides
   */
  function renderGuides() {
    if (!guidesGrid) return;

    guidesGrid.innerHTML = GUIDES.map(guide => {
      return `
        <article class="guide-card">
          <div class="guide-img-wrap">
            <img src="${guide.image}" alt="${guide.altText || guide.title}" loading="lazy" decoding="async">
          </div>
          <div class="guide-body">
            <div class="guide-meta">
              <span>${guide.date}</span>
              <span>•</span>
              <span>${guide.readTime}</span>
            </div>
            <h4 class="guide-title">${guide.title}</h4>
            <p class="guide-excerpt">${guide.excerpt}</p>
            <a href="guides/${guide.id}" class="guide-link">
              <span>Read Full Edit</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </article>
      `;
    }).join("");
  }

  /**
   * Rating Star Renderer
   */
  let starGradientSeq = 0;
  function renderStarRating(rating) {
    const rounded = Math.round(rating * 2) / 2; // nearest half star
    const fullStars = Math.floor(rounded);
    const hasHalf = rounded - fullStars === 0.5;
    const starPath = "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z";
    let starsHtml = "";
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        starsHtml += `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="${starPath}"/></svg>`;
      } else if (i === fullStars && hasHalf) {
        const gid = `halfStar${++starGradientSeq}`;
        starsHtml += `<svg width="14" height="14" viewBox="0 0 24 24"><defs><linearGradient id="${gid}"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs><path d="${starPath}" fill="url(#${gid})" stroke="currentColor"/></svg>`;
      } else {
        starsHtml += `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="${starPath}"/></svg>`;
      }
    }
    return starsHtml;
  }

  /**
   * Event Listeners Setup
   */
  function setupEventListeners() {
    // Category Tabs
    categoryTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        categoryTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        currentCategory = tab.dataset.category;
        currentPage = 1;

        // Auto-resolve filter conflicts so switching category never traps user in an empty state
        const testMatches = PRODUCTS.filter(p => matchCategory(p, currentCategory) && matchPrice(p, currentPriceFilter) && matchSearch(p, searchQuery));
        if (testMatches.length === 0) {
          currentPriceFilter = "all";
          if (priceFilter) priceFilter.value = "all";
          searchQuery = "";
          if (searchInput) searchInput.value = "";
          if (searchClearBtn) searchClearBtn.style.display = "none";
        }

        renderProducts();
      });
    });

    // Live Search with Debounce & Clear Button Toggle
    if (searchInput) {
    if (searchQuery) searchInput.value = searchQuery;
      searchInput.addEventListener("input", (e) => {
        const val = e.target.value;
        if (searchClearBtn) {
          searchClearBtn.style.display = val ? "flex" : "none";
        }
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => {
          searchQuery = val.trim();
          currentPage = 1;
          renderProducts();
        }, 120);
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener("click", () => {
        window.clearSearch();
      });
    }

    // Sort Selector
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        currentSort = e.target.value;
        currentPage = 1;
        renderProducts();
      });
    }

    // Price Filter
    if (priceFilter) {
      priceFilter.addEventListener("change", (e) => {
        currentPriceFilter = e.target.value;
        currentPage = 1;
        renderProducts();
      });
    }

    // Modal Close buttons
    modalCloseButtons.forEach(btn => {
      btn.addEventListener("click", closeModal);
    });

    // Close on backdrop click
    window.addEventListener("click", (e) => {
      if (e.target.classList.contains("modal-backdrop")) {
        closeModal();
      }
    });

    // Close on ESC key
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
      }
    });
  }

  /**
   * Global Instant Filter & Search Control APIs
   */
  window.clearSearch = function() {
    searchQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    if (searchClearBtn) {
      searchClearBtn.style.display = "none";
    }
    currentPage = 1;
    renderProducts();
  };

  window.setCategory = function(cat) {
    currentCategory = cat;
    categoryTabs.forEach(tab => {
      if (tab.dataset.category === cat) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });
    currentPage = 1;

    // Auto-resolve filter conflicts so switching category never traps user in an empty state
    const testMatches = PRODUCTS.filter(p => matchCategory(p, currentCategory) && matchPrice(p, currentPriceFilter) && matchSearch(p, searchQuery));
    if (testMatches.length === 0) {
      currentPriceFilter = "all";
      if (priceFilter) priceFilter.value = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (searchClearBtn) searchClearBtn.style.display = "none";
    }

    renderProducts();
  };

  window.setPrice = function(price) {
    currentPriceFilter = price;
    if (priceFilter) {
      priceFilter.value = price;
    }
    currentPage = 1;
    renderProducts();
  };

  window.resetFilters = function() {
    searchQuery = "";
    currentCategory = "all";
    currentPriceFilter = "all";
    currentSort = "featured";
    currentPage = 1;

    if (searchInput) {
      searchInput.value = "";
    }
    if (searchClearBtn) {
      searchClearBtn.style.display = "none";
    }
    if (priceFilter) {
      priceFilter.value = "all";
    }
    if (sortSelect) {
      sortSelect.value = "featured";
    }
    categoryTabs.forEach(tab => {
      if (tab.dataset.category === "all") {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });

    renderProducts();
  };

  /**
   * Handle Direct Product URL Deep Linking
   */
  function handleDeepLink() {
    const urlParams = new URLSearchParams(window.location.search);
    const hash = window.location.hash.replace("#", "");
    const targetId = urlParams.get("product") || (hash.startsWith("prod-") ? hash : null);

    if (targetId && typeof PRODUCTS !== "undefined" && PRODUCTS.some(p => p.id === targetId)) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.style.boxShadow = "0 0 0 3px var(--accent-gold), 0 10px 30px rgba(212, 155, 106, 0.4)";
          setTimeout(() => {
            el.style.transition = "box-shadow 1.5s ease";
            el.style.boxShadow = "";
          }, 3500);
        }
        openQuickView(targetId);
      }, 350);
    }
  }

  /**
   * Wishlist hearts — one visual language everywhere (2026-12-18 fix):
   * unsaved = white circle + pink outline heart; hover = light pink
   * tint only; saved (.active) = solid deep-pink circle + white filled
   * heart. CSS lives in styles.css (.wishlist-btn / .wishlist-heart-btn)
   * and in the inline .coco-heart rules on shop.html / deals.html.
   */

  function paintHeartButton(btn, saved) {
    btn.classList.toggle("active", saved);
    btn.setAttribute("aria-pressed", saved ? "true" : "false");
    btn.setAttribute("aria-label", saved ? "Remove from wishlist" : "Save to wishlist");
    btn.title = saved ? "Saved to Wishlist" : "Save to Favorites";
    const svg = btn.querySelector("svg");
    if (svg) svg.setAttribute("fill", saved ? "currentColor" : "none");
  }

  // Repaint every heart on the page from storage. This is what makes a
  // click visibly flip the heart on pages whose grid is rendered by an
  // inline script (shop.html) or static HTML (homepage/deals/guides),
  // where renderProducts() below is a no-op.
  function syncWishlistButtons() {
    document.querySelectorAll("[data-wishlist-id], .wishlist-btn, .coco-heart, .wishlist-heart-btn").forEach(btn => {
      let id = btn.getAttribute("data-wishlist-id");
      if (!id) {
        const m = (btn.getAttribute("onclick") || "").match(/toggleWishlist\('([^']+)'/);
        if (m) id = m[1];
      }
      if (id) paintHeartButton(btn, wishlist.includes(id));
    });
  }

  let wishlistToastTimer = null;
  function showWishlistToast(added) {
    let toast = document.getElementById("wishlist-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "wishlist-toast";
      toast.className = "wishlist-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = added ? "Saved to wishlist \u2665" : "Removed from wishlist";
    // Restart the transition even on rapid toggles.
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
    clearTimeout(wishlistToastTimer);
    wishlistToastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  }

  // Static product cards that ship without a heart (homepage Today's
  // Top Picks + Bestsellers .lux-prod, Deals .coco-card, guide-article
  // .v5-pick) get one injected, wired to the same lookiq_wishlist
  // storage. The product id comes from the card's own products/ link;
  // cards that already carry a heart (shop grid) are left alone.
  function initStaticWishlistHearts() {
    document.querySelectorAll(".lux-prod, .coco-card, .v5-pick").forEach(card => {
      if (card.querySelector(".wishlist-btn, .coco-heart, .wishlist-heart-btn")) return;
      let productId = null;
      card.querySelectorAll("a[href]").forEach(a => {
        if (productId) return;
        const m = (a.getAttribute("href") || "").match(/(?:^|\/)products\/([a-z0-9-]+)(?:\.html)?(?:[?#]|$)/i);
        if (m) productId = m[1];
      });
      if (!productId) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wishlist-heart-btn";
      btn.setAttribute("data-wishlist-id", productId);
      btn.innerHTML = HEART_SVG;
      paintHeartButton(btn, wishlist.includes(productId));
      btn.addEventListener("click", e => toggleWishlist(productId, e));
      // Guide picks: sit on the photo, not over the article text.
      const host = card.classList.contains("v5-pick") ? (card.querySelector(".ph") || card) : card;
      host.appendChild(btn);
    });
  }

  /**
   * Wishlist Toggle (Local Storage)
   */
  window.toggleWishlist = function(productId, event) {
    if (event) { event.preventDefault(); event.stopPropagation(); }

    const index = wishlist.indexOf(productId);
    const added = index === -1;
    if (added) {
      wishlist.push(productId);
    } else {
      wishlist.splice(index, 1);
    }

    localStorage.setItem("lookiq_wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
    renderProducts();
    renderWishlistPage();
    syncWishlistButtons();
    showWishlistToast(added);
  };

  function updateWishlistCount() {
    if (wishlistCounter) {
      wishlistCounter.textContent = wishlist.length;
    }
    const drawerCount = document.getElementById("drawer-wishlist-count");
    if (drawerCount) {
      drawerCount.textContent = wishlist.length;
    }
  }

  /**
   * Quick View Modal Opener
   */
  window.openQuickView = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product || !quickViewModal) return;

    const modalBody = quickViewModal.querySelector(".modal-body");
    const safeTitle = (product.altText || product.title).replace(/'/g, "\\'");
    
    modalBody.innerHTML = `
      <div class="quickview-layout">
        <div class="quickview-img zoomable-img-box" id="qv-zoom-container" onclick="openLightbox('${product.image}', '${safeTitle}')" title="Click to expand fullscreen">
          <div class="zoom-lens-badge">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="11" y1="8" x2="11" y2="14"></line>
              <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
            <span>Roll over to zoom • Click to expand</span>
          </div>
          <img src="${product.image}" alt="${product.altText || product.title}" id="qv-zoom-target" decoding="async">
        </div>
        <div class="quickview-details">
          <span class="quickview-badge">${product.badge}</span>
          <h3 class="quickview-title">${product.title}</h3>
          <div class="price-row" style="margin-bottom: 12px;">
            <span class="current-price" style="font-size: 1.6rem;">${LOOKIQ_CONFIG.currency}${product.price.toFixed(2)}</span>
            ${wasPrice(product) ? `<span class="original-price">${LOOKIQ_CONFIG.currency}${wasPrice(product).toFixed(2)}</span>` : ""}
          </div>
          <p class="quickview-desc">${product.shortDesc}</p>
          <ul class="quickview-features">
            ${product.features.map(f => `<li>${f}</li>`).join("")}
          </ul>
          <a href="${product.amazonLink}" target="_blank" rel="nofollow sponsored noopener" class="btn-amazon-buy" style="margin-top: auto; padding: 14px 20px;" onclick="trackClick('${product.id}', 'quickview_btn')">
            <svg viewBox="0 0 24 24" style="width: 20px; height: 20px;">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
            <span>View Current Price on Amazon</span>
          </a>
          <button class="btn-quickview-pin" onclick="saveToPinterest('${product.id}', event)">
            <svg viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
            <span>Save to Pinterest &bull; Pin Item</span>
          </button>
          <a href="products/${product.id}" class="quickview-details-link" style="display: block; text-align: center; margin-top: 10px; font-size: 0.84rem; color: var(--accent-gold); font-weight: 600; text-decoration: underline;">
            View Dedicated Product Page &amp; Full Reviews &rarr;
          </a>
          <p style="font-size: 0.72rem; color: var(--text-muted); margin-top: 10px; text-align: center;">
            Prime eligible • Free Returns available on Amazon.com
          </p>
        </div>
      </div>
    `;

    // Attach interactive Pan-Zoom events
    const zoomBox = document.getElementById("qv-zoom-container");
    const zoomImg = document.getElementById("qv-zoom-target");
    if (zoomBox && zoomImg) {
      zoomBox.addEventListener("mousemove", (e) => {
        const rect = zoomBox.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        zoomImg.style.transformOrigin = `${x}% ${y}%`;
        zoomImg.style.transform = "scale(2.25)";
      });
      zoomBox.addEventListener("mouseleave", () => {
        zoomImg.style.transform = "scale(1)";
        zoomImg.style.transformOrigin = "center center";
      });
    }

    quickViewModal.classList.add("active");
  };

  /**
   * Shop The Look Outfit Modal Opener
   */
  window.openOutfitModal = function(outfitId) {
    const outfit = OUTFITS.find(o => o.id === outfitId);
    if (!outfit || !outfitModal) return;

    const modalBody = outfitModal.querySelector(".modal-body");
    modalBody.innerHTML = `
      <div class="outfit-modal-layout">
        <div class="outfit-modal-header">
          <span class="section-tag">${outfit.tag}</span>
          <h3>${outfit.title}</h3>
          <p style="color: var(--text-secondary); font-size: 0.95rem;">${outfit.description}</p>
        </div>
        <div class="outfit-modal-grid">
          <div class="outfit-modal-img">
            <img src="${outfit.image}" alt="${outfit.title}">
            <button class="btn-pinterest-cta" style="margin-top: 14px; width: 100%;" onclick="saveOutfitToPinterest('${outfit.id}', event)">
              <svg viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
              <span>Save Full Look to Pinterest</span>
            </button>
          </div>
          <div class="bundle-items-list">
            <h4 style="font-size: 1.1rem; margin-bottom: 8px;">Complete the Outfit on Amazon:</h4>
            ${outfit.items.map(item => `
              <div class="bundle-item-card">
                <div class="bundle-item-info">
                  <h5>${item.name}</h5>
                  <span>${item.category}</span>
                </div>
                <div class="bundle-item-action">
                  <span class="bundle-item-price">${item.price}</span>
                  <a href="${item.amazonLink}" target="_blank" rel="nofollow sponsored noopener" class="btn-bundle-buy">
                    <span>Shop</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                </div>
              </div>
            `).join("")}
            <div style="margin-top: 16px; padding: 14px; background: var(--bg-secondary); border-radius: var(--radius-sm); font-size: 0.78rem; color: var(--text-muted); line-height: 1.5;">
              <strong style="color: var(--accent-gold); text-transform: uppercase; letter-spacing: 0.05em;">Style Tip:</strong> Adding all pieces to your Amazon cart qualifies for free US shipping and keeps your outfit coordinated effortlessly.
            </div>
          </div>
        </div>
      </div>
    `;

    outfitModal.classList.add("active");
  };

  /**
   * Close Any Open Modal
   */
  function closeModal() {
    if (quickViewModal) quickViewModal.classList.remove("active");
    if (outfitModal) outfitModal.classList.remove("active");
  }

  /**
   * Elevated Auto-Rotating Trending Ticker with 3D Slide-Fade & Controls
   */
  function initTrendingTicker() {
    const tickerItems = document.querySelectorAll(".ticker-item");
    if (tickerItems.length <= 1) return;

    let currentIndex = 0;
    let tickerInterval = null;
    let isPaused = false;

    function goToTicker(nextIndex) {
      const current = tickerItems[currentIndex];
      const next = tickerItems[nextIndex];

      current.classList.remove("active");
      current.classList.add("exit");

      setTimeout(() => {
        current.classList.remove("exit");
      }, 500);

      next.classList.add("active");
      currentIndex = nextIndex;
    }

    function showNextTicker() {
      const nextIdx = (currentIndex + 1) % tickerItems.length;
      goToTicker(nextIdx);
    }

    function showPrevTicker() {
      const prevIdx = (currentIndex - 1 + tickerItems.length) % tickerItems.length;
      goToTicker(prevIdx);
    }

    function startTicker() {
      if (!tickerInterval && !isPaused) {
        tickerInterval = setInterval(showNextTicker, 4500);
      }
    }

    function stopTicker() {
      if (tickerInterval) {
        clearInterval(tickerInterval);
        tickerInterval = null;
      }
    }

    startTicker();

    const tickerWrap = document.querySelector(".trending-ticker-wrap");
    if (tickerWrap) {
      tickerWrap.addEventListener("mouseenter", () => {
        isPaused = true;
        stopTicker();
      });
      tickerWrap.addEventListener("mouseleave", () => {
        isPaused = false;
        startTicker();
      });
    }

    // Previous and Next button listeners
    const prevBtn = document.getElementById("ticker-prev-btn");
    const nextBtn = document.getElementById("ticker-next-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showPrevTicker();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showNextTicker();
      });
    }
  }

  /**
   * Dynamic Sticky Header Scroll State
   */
  function initHeaderScrollState() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 36) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
      lastScrollY = currentScrollY;
      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    }, { passive: true });

    // Initial check
    handleScroll();
  }

  /**
   * Prime Verified Trust Popover Interactive Card
   */
  function initTrustBadge() {
    const trigger = document.getElementById("trust-popover-trigger");
    const popover = document.getElementById("trust-popover");
    if (!trigger || !popover) return;

    let timeoutId = null;

    function openPopover() {
      clearTimeout(timeoutId);
      popover.classList.add("active");
      trigger.setAttribute("aria-expanded", "true");
    }

    function closePopover() {
      timeoutId = setTimeout(() => {
        popover.classList.remove("active");
        trigger.setAttribute("aria-expanded", "false");
      }, 250);
    }

    trigger.addEventListener("mouseenter", openPopover);
    trigger.addEventListener("mouseleave", closePopover);
    popover.addEventListener("mouseenter", openPopover);
    popover.addEventListener("mouseleave", closePopover);

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isActive = popover.classList.contains("active");
      if (isActive) {
        popover.classList.remove("active");
        trigger.setAttribute("aria-expanded", "false");
      } else {
        openPopover();
      }
    });

    document.addEventListener("click", (e) => {
      if (!popover.contains(e.target) && !trigger.contains(e.target)) {
        popover.classList.remove("active");
        trigger.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && popover.classList.contains("active")) {
        popover.classList.remove("active");
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /**
   * Spotlight Quick Search Modal (header search)
   * FIX 2026-11-11: css/styles.css reveals this overlay with the `.open`
   * class — the old code toggled `.active`, so the modal stayed
   * visibility:hidden forever and header search appeared dead. All links
   * and images are built with SITE_BASE so results work from guides/ and
   * products/ pages too (previously every result link 404'd from subfolders).
   */
  function initSpotlightSearch() {
    let overlay = document.getElementById("spotlight-modal");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "spotlight-modal";
      overlay.className = "spotlight-modal-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Search Curated Collection");
      overlay.innerHTML = `
        <div class="spotlight-dialog">
          <div class="spotlight-search-bar">
            <svg class="spotlight-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" id="spotlight-search-input" class="spotlight-input" placeholder="Search dresses, bags, shoes, brands..." autocomplete="off" />
            <span class="spotlight-esc-hint">ESC</span>
            <button class="spotlight-close-btn" id="spotlight-close" aria-label="Close search">&times;</button>
          </div>
          <div class="spotlight-popular">
            <div class="spotlight-popular-title">Popular right now</div>
            <div class="spotlight-tags">
              <button class="spotlight-tag" onclick="runSpotlightSearch('Sequin Dress')">Sequin Dress</button>
              <button class="spotlight-tag" onclick="runSpotlightSearch('Trench')">Trench</button>
              <button class="spotlight-tag" onclick="runSpotlightSearch('Sweater Dress')">Sweater Dress</button>
              <button class="spotlight-tag" onclick="runSpotlightSearch('Sneakers')">Sneakers</button>
              <button class="spotlight-tag" onclick="runSpotlightSearch('Under $25')">Under $25</button>
            </div>
          </div>
          <div class="spotlight-results" id="spotlight-results-list">
            <!-- Dynamically populated -->
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    const searchInput = document.getElementById("spotlight-search-input");
    const resultsContainer = document.getElementById("spotlight-results-list");
    const closeBtn = document.getElementById("spotlight-close");

    function openSearch() {
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
      renderSpotlightResults(searchInput ? searchInput.value : "");
      setTimeout(() => {
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      }, 80);
    }

    function closeSearch() {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
      if (searchInput) searchInput.value = "";
    }

    window.openSpotlightSearch = openSearch;
    window.closeSpotlightSearch = closeSearch;

    window.runSpotlightSearch = function(tag) {
      if (searchInput) {
        searchInput.value = tag;
        renderSpotlightResults(tag);
        searchInput.focus();
      }
    };

    function renderSpotlightResults(query) {
      if (!resultsContainer) return;
      if (typeof PRODUCTS === "undefined") {
        resultsContainer.innerHTML = `<div class="spotlight-empty-state"><p>Loading the collection&hellip;</p></div>`;
        ensureCatalog().then(() => renderSpotlightResults(searchInput ? searchInput.value : ""));
        return;
      }
      const q = (query || "").trim();

      let matched = [];
      if (!q) {
        // Sensible defaults: highest-rated, most-reviewed pieces first
        matched = [...PRODUCTS]
          .sort((a, b) => (b.rating - a.rating) || ((b.reviewsCount || 0) - (a.reviewsCount || 0)))
          .slice(0, 6);
      } else if (q.toLowerCase() === "under $25") {
        matched = PRODUCTS.filter(p => p.price <= 25).slice(0, 8);
      } else {
        matched = PRODUCTS.filter(p => matchSearch(p, q)).slice(0, 8);
      }

      if (matched.length === 0) {
        resultsContainer.innerHTML = `
          <div class="spotlight-empty-state">
            <p>No curated pieces found matching "<strong>${escapeHtml(q)}</strong>".</p>
            <p class="spotlight-empty-hint">Try a category (&ldquo;dress&rdquo;, &ldquo;sneakers&rdquo;), a brand, or a price like &ldquo;under $25&rdquo;.</p>
            <a href="${siteUrl("shop")}" class="btn-secondary" onclick="closeSpotlightSearch()" style="margin-top: 10px; display: inline-block;">Browse Full Shop Catalog &rarr;</a>
          </div>
        `;
        return;
      }

      resultsContainer.innerHTML = matched.map(p => {
        const affLink = getAffiliateLink(p.asin, p.amazonLink);
        return `
          <a href="${siteUrl("products/" + p.id)}" class="spotlight-item" onclick="closeSpotlightSearch()">
            <img src="${productThumb(p)}" onerror="this.onerror=null;this.src='${productImg(p)}'" alt="${escapeHtml(p.altText || p.title + " — Amazon fashion find, styled look")}" loading="lazy" decoding="async" width="1000" height="1150" />
            <div class="spotlight-item-content">
              <div class="spotlight-item-title">${escapeHtml(p.title)}</div>
              <div class="spotlight-item-sub">
                <span class="spotlight-item-price">$${p.price.toFixed(2)}</span>
                <span>&bull;</span>
                ${hasRating(p) ? `<span>${p.rating} \u2605</span><span>(${(p.reviewsCount || 0).toLocaleString()})</span>` : `<span>New pick</span>`}
              </div>
            </div>
            <span class="spotlight-item-action" onclick="event.preventDefault(); event.stopPropagation(); window.open('${affLink}', '_blank');">Shop Prime &rarr;</span>
          </a>
        `;
      }).join("");
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        renderSpotlightResults(e.target.value);
      });
    }

    if (closeBtn) closeBtn.addEventListener("click", closeSearch);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeSearch();
    });

    // Keyboard Shortcuts: '/' or 'Ctrl+K' or 'Cmd+K' to open; 'Escape' to close
    document.addEventListener("keydown", (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      const isInput = ["INPUT", "TEXTAREA", "SELECT"].includes(activeTag);
      if ((e.key === "/" && !isInput) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape" && overlay.classList.contains("open")) {
        closeSearch();
      }
    });

    // Header search trigger button
    const searchTrigger = document.getElementById("header-search-btn");
    if (searchTrigger) {
      searchTrigger.addEventListener("click", (e) => {
        e.preventDefault();
        openSearch();
      });
    }
  }

  /**
   * Wishlist navigation — the header heart now opens the dedicated
   * wishlist page (wishlist.html), which renders saved items from
   * localStorage. FIX 2026-11-11: the old slide-out drawer toggled the
   * `.active` class while its CSS only defined `.open`, so the drawer
   * could never appear; on product pages the heart was a plain link to
   * shop.html. A real page is simpler, shareable and works everywhere.
   */
  function initWishlistNav() {
    const goToWishlist = () => { window.location.href = siteUrl("wishlist"); };
    document.querySelectorAll("#wishlist-header-btn, .action-btn[title='Saved Favorites']").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        goToWishlist();
      });
    });
    // Legacy aliases — older inline handlers referenced the drawer names.
    window.openWishlistDrawer = goToWishlist;
    window.closeWishlistDrawer = function() {};
    renderWishlistPage();
  }

  /**
   * Wishlist page renderer (wishlist.html only — no-ops elsewhere).
   * Reads the same `lookiq_wishlist` localStorage key as the card hearts,
   * resolves IDs against the live catalogue and skips stale IDs.
   */
  function renderWishlistPage() {
    const wrap = document.getElementById("wishlist-page-items");
    if (!wrap) return;
    ensureCatalog().then(ok => {
      const saved = ok ? PRODUCTS.filter(p => wishlist.includes(p.id)) : [];
      const countEl = document.getElementById("wishlist-page-count");
      if (countEl) countEl.textContent = saved.length;
      const countLabel = document.getElementById("wishlist-page-count-label");
      if (countLabel) countLabel.textContent = saved.length === 1 ? "saved piece" : "saved pieces";

      if (saved.length === 0) {
        wrap.innerHTML = `
          <div class="wl-empty">
            <div class="wl-empty-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
            <h3>Your wishlist is empty</h3>
            <p>Tap the heart on any piece you love and it will be waiting for you here.</p>
            <div class="wl-empty-actions">
              <a href="${siteUrl("shop")}" class="wl-btn-primary">Browse the Shop</a>
              <a href="${siteUrl("valentines-event-shop")}" class="wl-btn-secondary">Valentine's Event Shop</a>
            </div>
          </div>
        `;
        return;
      }

      wrap.innerHTML = saved.map(p => {
        const affLink = getAffiliateLink(p.asin, p.amazonLink);
        return `
          <article class="wl-card">
            <button type="button" class="wishlist-heart-btn active" data-wishlist-id="${p.id}" aria-pressed="true" onclick="removeWishlistItem('${p.id}', event)" aria-label="Remove from wishlist" title="Saved to Wishlist">${HEART_SVG}</button>
            <button class="wl-remove" onclick="removeWishlistItem('${p.id}', event)" aria-label="Remove from wishlist" title="Remove">&times;</button>
            <a class="wl-card-img" href="${siteUrl("products/" + p.id)}">
              <img src="${productThumb(p)}" onerror="this.onerror=null;this.src='${productImg(p)}'" alt="${escapeHtml(p.altText || p.title + " — Amazon fashion find, styled look")}" loading="lazy" decoding="async" width="1000" height="1150" />
            </a>
            <div class="wl-card-body">
              <h3 class="wl-card-title"><a href="${siteUrl("products/" + p.id)}">${escapeHtml(p.title)}</a></h3>
              ${hasRating(p) ? `<div class="wl-card-rating"><span class="stars">${renderStarRating(p.rating)}</span><span class="wl-card-rating-num">${p.rating.toFixed(1)} (${(p.reviewsCount || 0).toLocaleString()} reviews)</span></div>` : `<div class="wl-card-rating"><span class="wl-card-rating-num">New pick</span></div>`}
              <div class="wl-card-price">$${p.price.toFixed(2)}${wasPrice(p) ? ` <span class="wl-card-was">$${wasPrice(p).toFixed(2)}</span>` : ""}</div>
              <div class="wl-card-actions">
                <a href="${affLink}" target="_blank" rel="nofollow sponsored noopener" class="wl-btn-primary" onclick="trackClick('${p.id}', 'wishlist_page')">View on Amazon</a>
                <a href="${siteUrl("products/" + p.id)}" class="wl-btn-secondary">Details</a>
              </div>
            </div>
          </article>
        `;
      }).join("");
    });
  }

  window.removeWishlistItem = function(id, event) {
    if (event) event.stopPropagation();
    toggleWishlist(id);
    renderWishlistPage();
  };

  /**
   * Product pages: inject a "Save to Wishlist" toggle directly under the
   * main Amazon CTA. PDP templates ship without any wishlist control of
   * their own (their only heart was the header link), so saving the very
   * product you are viewing was impossible.
   */
  function initPdpWishlistButton() {
    const match = window.location.pathname.match(/\/products\/([a-z0-9-]+)(?:\.html)?/i);
    if (!match) return;
    const productId = match[1];
    ensureCatalog().then(ok => {
      if (!ok || document.getElementById("pdp-wishlist-btn")) return;
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;
      const cta = document.querySelector(".btn-amazon-cta-large");
      const title = document.querySelector("h1.product-page-title");
      if (!cta && !title) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "pdp-wishlist-btn";
      btn.className = "pdp-wishlist-btn";
      const paint = () => {
        // Read storage fresh so the label always matches what is saved.
        let stored = [];
        try { stored = JSON.parse(localStorage.getItem("lookiq_wishlist")) || []; } catch (e) {}
        const saved = stored.includes(productId);
        btn.classList.toggle("saved", saved);
        btn.setAttribute("aria-pressed", saved ? "true" : "false");
        btn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          <span>${saved ? "Saved to Wishlist" : "Save to Wishlist"}</span>
        `;
      };
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        toggleWishlist(productId);
        paint();
      });
      paint();
      if (cta) cta.insertAdjacentElement("afterend", btn);
      else title.insertAdjacentElement("afterend", btn);
    });
  }

  /**
   * Quick View Modal Opener
   */
  window.openQuickView = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product || !quickViewModal) return;

    const modalBody = quickViewModal.querySelector(".modal-body");
    const safeTitle = (product.altText || product.title).replace(/'/g, "\\'");
    
    modalBody.innerHTML = `
      <div class="quickview-layout">
        <div class="quickview-img zoomable-img-box" id="qv-zoom-container" onclick="openLightbox('${product.image}', '${safeTitle}')" title="Click to expand fullscreen">
          <div class="zoom-lens-badge">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="11" y1="8" x2="11" y2="14"></line>
              <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
            <span>Roll over to zoom • Click to expand</span>
          </div>
          <img src="${product.image}" alt="${product.altText || product.title}" id="qv-zoom-target" decoding="async">
        </div>
        <div class="quickview-details">
          <span class="quickview-badge">${product.badge}</span>
          <h3 class="quickview-title">${product.title}</h3>
          <div class="price-row" style="margin-bottom: 12px;">
            <span class="current-price" style="font-size: 1.6rem;">${LOOKIQ_CONFIG.currency}${product.price.toFixed(2)}</span>
            ${wasPrice(product) ? `<span class="original-price">${LOOKIQ_CONFIG.currency}${wasPrice(product).toFixed(2)}</span>` : ""}
          </div>
          <p class="quickview-desc">${product.shortDesc}</p>
          <ul class="quickview-features">
            ${product.features.map(f => `<li>${f}</li>`).join("")}
          </ul>
          <a href="${product.amazonLink}" target="_blank" rel="nofollow sponsored noopener" class="btn-amazon-buy" style="margin-top: auto; padding: 14px 20px;" onclick="trackClick('${product.id}', 'quickview_btn')">
            <svg viewBox="0 0 24 24" style="width: 20px; height: 20px;">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
            <span>View Current Price on Amazon</span>
          </a>
          <button class="btn-quickview-pin" onclick="saveToPinterest('${product.id}', event)">
            <svg viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
            <span>Save to Pinterest &bull; Pin Item</span>
          </button>
          <a href="products/${product.id}" class="quickview-details-link" style="display: block; text-align: center; margin-top: 10px; font-size: 0.84rem; color: var(--accent-gold); font-weight: 600; text-decoration: underline;">
            View Dedicated Product Page &amp; Full Reviews &rarr;
          </a>
          <p style="font-size: 0.72rem; color: var(--text-muted); margin-top: 10px; text-align: center;">
            Prime eligible • Free Returns available on Amazon.com
          </p>
        </div>
      </div>
    `;

    // Attach interactive Pan-Zoom events
    const zoomBox = document.getElementById("qv-zoom-container");
    const zoomImg = document.getElementById("qv-zoom-target");
    if (zoomBox && zoomImg) {
      zoomBox.addEventListener("mousemove", (e) => {
        const rect = zoomBox.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        zoomImg.style.transformOrigin = `${x}% ${y}%`;
        zoomImg.style.transform = "scale(2.25)";
      });
      zoomBox.addEventListener("mouseleave", () => {
        zoomImg.style.transform = "scale(1)";
        zoomImg.style.transformOrigin = "center center";
      });
    }

    quickViewModal.classList.add("active");
  };

  /**
   * Shop The Look Outfit Modal Opener
   */
  window.openOutfitModal = function(outfitId) {
    const outfit = OUTFITS.find(o => o.id === outfitId);
    if (!outfit || !outfitModal) return;

    const modalBody = outfitModal.querySelector(".modal-body");
    modalBody.innerHTML = `
      <div class="outfit-modal-layout">
        <div class="outfit-modal-header">
          <span class="section-tag">${outfit.tag}</span>
          <h3>${outfit.title}</h3>
          <p style="color: var(--text-secondary); font-size: 0.95rem;">${outfit.description}</p>
        </div>
        <div class="outfit-modal-grid">
          <div class="outfit-modal-img">
            <img src="${outfit.image}" alt="${outfit.title}">
            <button class="btn-pinterest-cta" style="margin-top: 14px; width: 100%;" onclick="saveOutfitToPinterest('${outfit.id}', event)">
              <svg viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
              <span>Save Full Look to Pinterest</span>
            </button>
          </div>
          <div class="bundle-items-list">
            <h4 style="font-size: 1.1rem; margin-bottom: 8px;">Complete the Outfit on Amazon:</h4>
            ${outfit.items.map(item => `
              <div class="bundle-item-card">
                <div class="bundle-item-info">
                  <h5>${item.name}</h5>
                  <span>${item.category}</span>
                </div>
                <div class="bundle-item-action">
                  <span class="bundle-item-price">${item.price}</span>
                  <a href="${item.amazonLink}" target="_blank" rel="nofollow sponsored noopener" class="btn-bundle-buy">
                    <span>Shop</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                </div>
              </div>
            `).join("")}
            <div style="margin-top: 16px; padding: 14px; background: var(--bg-secondary); border-radius: var(--radius-sm); font-size: 0.78rem; color: var(--text-muted); line-height: 1.5;">
              <strong style="color: var(--accent-gold); text-transform: uppercase; letter-spacing: 0.05em;">Style Tip:</strong> Adding all pieces to your Amazon cart qualifies for free US shipping and keeps your outfit coordinated effortlessly.
            </div>
          </div>
        </div>
      </div>
    `;

    outfitModal.classList.add("active");
  };

  /**
   * Close Any Open Modal
   */
  function closeModal() {
    if (quickViewModal) quickViewModal.classList.remove("active");
    if (outfitModal) outfitModal.classList.remove("active");
  }

  /**
   * Auto-Rotating Trending Ticker
   */
  function initTrendingTicker() {
    const tickerItems = document.querySelectorAll(".ticker-item");
    if (tickerItems.length <= 1) return;

    let currentIndex = 0;
    let tickerInterval = null;

    function showNextTicker() {
      tickerItems[currentIndex].classList.remove("active");
      currentIndex = (currentIndex + 1) % tickerItems.length;
      tickerItems[currentIndex].classList.add("active");
    }

    function startTicker() {
      if (!tickerInterval) {
        tickerInterval = setInterval(showNextTicker, 3800);
      }
    }

    function stopTicker() {
      if (tickerInterval) {
        clearInterval(tickerInterval);
        tickerInterval = null;
      }
    }

    startTicker();

    const tickerWrap = document.querySelector(".trending-ticker-wrap");
    if (tickerWrap) {
      tickerWrap.addEventListener("mouseenter", stopTicker);
      tickerWrap.addEventListener("mouseleave", startTicker);
    }
  }

  /**
   * Click / Outbound Conversion Analytics Tracking
   */
  window.trackClick = function(id, source) {
    console.log(`[LOOKIQ Analytics] Outbound Amazon Click -> Product: ${id} | Source: ${source} | Timestamp: ${new Date().toISOString()}`);
  };

  /**
   * 1-Click Pinterest Pin It & Viral Social Sharing Handlers
   */
  window.saveToPinterest = function(productId, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const product = typeof PRODUCTS !== "undefined" ? PRODUCTS.find(p => p.id === productId) : null;
    if (!product) return;

    const baseUrl = "https://lookiqfashion.com/";
    const pageUrl = `${baseUrl}products/${product.id}`;
    const imgUrl = product.image.startsWith("http") ? product.image : `${baseUrl}${product.image}`;
    const description = `${product.title} - Verified Amazon Find on LOOKIQ for $${product.price.toFixed(2)}. Check sizing, reviews & style tips!`;

    const pinUrl = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(pageUrl)}&media=${encodeURIComponent(imgUrl)}&description=${encodeURIComponent(description)}`;
    window.open(pinUrl, "_blank", "width=750,height=600,toolbar=0,menubar=0,location=0,status=0,scrollbars=yes,resizable=yes");
  };

  window.saveOutfitToPinterest = function(outfitId, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const outfit = typeof OUTFITS !== "undefined" ? OUTFITS.find(o => o.id === outfitId) : null;
    if (!outfit) return;

    const baseUrl = "https://lookiqfashion.com/";
    const pageUrl = `${baseUrl}lookbook#${outfitId}`;
    const imgUrl = outfit.image.startsWith("http") ? outfit.image : `${baseUrl}${outfit.image}`;
    const description = `${outfit.title} (${outfit.tag}) - Shop this complete aesthetic outfit capsule on LOOKIQ!`;

    const pinUrl = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(pageUrl)}&media=${encodeURIComponent(imgUrl)}&description=${encodeURIComponent(description)}`;
    window.open(pinUrl, "_blank", "width=750,height=600,toolbar=0,menubar=0,location=0,status=0,scrollbars=yes,resizable=yes");
  };

  window.saveDupeToPinterest = function(title, relativeImg, targetUrl, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const baseUrl = "https://lookiqfashion.com/";
    const pageUrl = targetUrl.startsWith("http") ? targetUrl : `${baseUrl}${targetUrl}`;
    const imgUrl = relativeImg.startsWith("http") ? relativeImg : `${baseUrl}${relativeImg}`;
    const description = `${title} - The Look for Less! Smart Style Twin comparison & review on LOOKIQ.`;

    const pinUrl = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(pageUrl)}&media=${encodeURIComponent(imgUrl)}&description=${encodeURIComponent(description)}`;
    window.open(pinUrl, "_blank", "width=750,height=600,toolbar=0,menubar=0,location=0,status=0,scrollbars=yes,resizable=yes");
  };

  // Mobile Navigation Drawer Controller
  const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileCloseBtn = document.getElementById('mobile-drawer-close');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const mobileOverlay = document.getElementById('mobile-nav-overlay');

  if (mobileToggleBtn && mobileDrawer && mobileOverlay) {
    function openDrawer() {
      mobileDrawer.classList.add('active');
      mobileOverlay.classList.add('active');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      mobileOverlay.setAttribute('aria-hidden', 'false');
      mobileToggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      mobileDrawer.classList.remove('active');
      mobileOverlay.classList.remove('active');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      mobileOverlay.setAttribute('aria-hidden', 'true');
      mobileToggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    mobileToggleBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      openDrawer();
    });

    if (mobileCloseBtn) {
      mobileCloseBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        closeDrawer();
      });
    }

    mobileOverlay.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
        closeDrawer();
      }
    });
  }

  // ==========================================================================
  // 3D Curved Perspective Runway Showcase Controller
  // ==========================================================================
  function init3DCurvedCarousel() {
    const stage = document.getElementById("stage");
    if (!stage) return;

    const cards = Array.from(stage.querySelectorAll(".card-3d"));
    if (!cards.length) return;

    const total = cards.length;
    let activeIndex = 0;
    let timer = null;
    const interval = 2000; // 2.0s continuous dynamic auto-rotation

    const detailTag = document.getElementById("detail-tag");
    const detailTitle = document.getElementById("detail-title");
    const detailMeta = document.getElementById("detail-meta");
    const detailLink = document.getElementById("detail-link");

    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");

    const products = [
      {
        num: '#01',
        category: 'OUTERWEAR • THE LOOK FOR LESS',
        title: 'Farktop Double-Breasted Long Trench Coat',
        meta: 'Verified Amazon Prime Deal • <strong>$39.99</strong> (Save $1,400+ vs Burberry)',
        link: 'products/oversized-trench-coat'
      },
      {
        num: '#02',
        category: 'EYEWEAR • CELINE TRIOMPHE TWIN',
        title: 'SOJOS Retro Oval Polarized Sunglasses',
        meta: 'Verified UV400 Protection • <strong>$15.99</strong> (Save $334 vs Luxury)',
        link: 'products/retro-oval-sunglasses'
      },
      {
        num: '#03',
        category: 'BAGS • THE ROW BOURSE TWIN',
        title: 'Soft Vegan Leather Slouchy Hobo Shoulder Bag',
        meta: 'Ultra-Soft Aesthetic Drape • <strong>$28.90</strong> (Save $1,420 vs Luxury)',
        link: 'products/slouchy-hobo-shoulder-bag'
      },
      {
        num: '#04',
        category: 'KNITWEAR • AUTUMN CAPSULE',
        title: 'ANRABESS Chunky Batwing Turtleneck Sweater',
        meta: 'Heavyweight Ribbed Knit • <strong>$39.99</strong> (4.6★ 8,900+ Reviews)',
        link: 'products/oversized-turtleneck-sweater'
      },
      {
        num: '#05',
        category: 'PANTS • CAPSULE ESSENTIAL',
        title: 'Nimin High-Waisted Wide-Leg Pleated Trousers',
        meta: 'Flattering Drape with Pockets • <strong>$34.99</strong> (4.7★ 4,120+ Reviews)',
        link: 'products/pleated-wide-leg-trousers'
      },
      {
        num: '#06',
        category: 'RESORT • SUMMER CHIC',
        title: 'Ekouaer Casual Button-Down Beach Shirt Coverup',
        meta: 'Breezy Linen Feel • <strong>$29.99</strong> (4.8★ 7,300+ Reviews)',
        link: 'products/beach-shirt-coverup'
      },
      {
        num: '#07',
        category: 'SHOES • BESTSELLING BOOT',
        title: 'SODA Chance Lug Sole Chelsea Ankle Booties',
        meta: 'Elastic Gore Pull-On • <strong>$39.98</strong> (4.7★ 9,400+ Reviews)',
        link: 'products/chunky-chelsea-booties'
      },
      {
        num: '#08',
        category: 'JEWELRY • EVERYDAY STAPLE',
        title: 'PAVOI 14K Gold Plated Thick Huggie Hoop Earrings',
        meta: 'Hypoallergenic Classic • <strong>$12.95</strong> (4.9★ 45,000+ Reviews)',
        link: 'products/gold-huggie-hoop-earrings'
      }
    ];

    function getMetrics() {
      const w = window.innerWidth;
      if (w < 600) {
        return { xStep: 145, zStep: 60, yStep: 8, maxDist: 2 };
      } else if (w < 992) {
        return { xStep: 195, zStep: 75, yStep: 11, maxDist: 3 };
      } else {
        return { xStep: 250, zStep: 95, yStep: 14, maxDist: 3 };
      }
    }

    function updateCarousel() {
      const { xStep, zStep, yStep, maxDist } = getMetrics();

      cards.forEach((card, i) => {
        let diff = i - activeIndex;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;

        const absDiff = Math.abs(diff);
        const isActive = absDiff === 0;

        card.classList.toggle("is-active", isActive);

        if (absDiff > maxDist) {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          card.style.setProperty("--x", `${diff * (xStep + 25)}px`);
          card.style.setProperty("--y", `0px`);
          card.style.setProperty("--z", `-450px`);
          card.style.setProperty("--ry", `${diff * -22}deg`);
          card.style.setProperty("--scale", "0.4");
          card.style.transform = "";
          card.setAttribute("aria-hidden", "true");
          return;
        }

        const xOffset = diff * xStep;
        const zOffset = -Math.pow(absDiff, 1.35) * zStep;
        const yRotation = diff * -20;
        const yOffset = Math.pow(absDiff, 1.5) * yStep;
        const scale = Math.max(0.68, 1 - absDiff * 0.11);
        const opacity = Math.max(0.48, 1 - absDiff * 0.18);
        const zIndex = 50 - Math.round(absDiff * 10);

        card.style.opacity = opacity;
        card.style.zIndex = zIndex;
        card.style.pointerEvents = "auto";
        card.style.filter = isActive ? "none" : "brightness(0.96) contrast(1.04)";

        // Set CSS custom variables for dynamic 3D geometry & smooth CSS hover
        card.style.setProperty("--x", `${xOffset}px`);
        card.style.setProperty("--y", `${yOffset}px`);
        card.style.setProperty("--z", `${zOffset}px`);
        card.style.setProperty("--ry", `${yRotation}deg`);
        card.style.setProperty("--scale", scale);

        // Clear inline transform so CSS transform using var(--x, ...) and hover transitions take effect
        card.style.transform = "";

        card.setAttribute("aria-hidden", isActive ? "false" : "true");
      });

      // Update active detail panel
      if (products[activeIndex] && detailTitle) {
        const cur = products[activeIndex];
        if (detailTag) detailTag.innerText = `${cur.num} • ${cur.category}`;
        detailTitle.innerText = cur.title;
        if (detailMeta) detailMeta.innerHTML = cur.meta;
        if (detailLink) detailLink.href = cur.link;
      }
    }

    function goTo(index) {
      activeIndex = (index + total) % total;
      updateCarousel();
    }

    function next() { goTo(activeIndex + 1); }
    function prev() { goTo(activeIndex - 1); }

    function startAutoplay() {
      stopAutoplay();
      timer = setInterval(next, interval);
    }

    function stopAutoplay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        next();
        startAutoplay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.preventDefault();
        prev();
        startAutoplay();
      });
    }

    // Card click interaction: center item navigates, side items bring to center
    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        if (i === activeIndex) {
          window.location.href = products[i].link;
        } else {
          goTo(i);
          startAutoplay();
        }
      });
    });

    // Touch & Mouse Dragging across stage
    let startX = 0;
    let isDragging = false;

    stage.addEventListener("mousedown", (e) => {
      isDragging = true;
      startX = e.clientX;
      stopAutoplay();
    });

    window.addEventListener("mouseup", () => {
      if (isDragging) {
        isDragging = false;
        startAutoplay();
      }
    });

    stage.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 28) {
        if (dx < 0) next();
        else prev();
        isDragging = false;
        startAutoplay();
      }
    });

    // Mobile & Tablet Touch
    stage.addEventListener("touchstart", (e) => {
      if (e.touches && e.touches[0]) startX = e.touches[0].clientX;
      stopAutoplay();
    }, { passive: true });

    stage.addEventListener("touchend", (e) => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 22) {
        if (dx < 0) next();
        else prev();
      }
      startAutoplay();
    }, { passive: true });

    stage.addEventListener("touchcancel", () => {
      startAutoplay();
    }, { passive: true });

    // Keyboard navigation
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { next(); startAutoplay(); }
      if (e.key === "ArrowLeft") { prev(); startAutoplay(); }
    });

    // Pause on card / detail hover and resume immediately when cursor or finger leaves
    cards.forEach((card) => {
      card.addEventListener("mouseenter", stopAutoplay);
      card.addEventListener("mouseleave", startAutoplay);
    });

    if (prevBtn) {
      prevBtn.addEventListener("mouseenter", stopAutoplay);
      prevBtn.addEventListener("mouseleave", startAutoplay);
    }
    if (nextBtn) {
      nextBtn.addEventListener("mouseenter", stopAutoplay);
      nextBtn.addEventListener("mouseleave", startAutoplay);
    }

    const detailPanel = document.getElementById("detail-panel");
    if (detailPanel) {
      detailPanel.addEventListener("mouseenter", stopAutoplay);
      detailPanel.addEventListener("mouseleave", startAutoplay);
    }

    // Tab visibility handling (pause when tab hidden, resume when active)
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });

    // Responsive recalculation on resize
    window.addEventListener("resize", updateCarousel);

    // Initial render and autoplay start
    updateCarousel();
    startAutoplay();
  }

  // Initialize 3D Curved Runway Showcase
  init3DCurvedCarousel();
});


/* ============================================================
   BACK TO TOP - CocoMelody-style red disc + scroll-progress ring
   ============================================================ */
(function () {
  if (document.querySelector('.back-to-top')) return;
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.setAttribute('title', 'Back to top');
  btn.innerHTML = '<svg viewBox="0 0 44 44" fill="none" aria-hidden="true">'
    + '<circle class="btt-track" cx="22" cy="22" r="20" stroke-width="2.5"></circle>'
    + '<circle class="btt-prog" cx="22" cy="22" r="20" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 22 22)"></circle>'
    + '<polyline class="btt-chev" points="14.5,20 22,12.5 29.5,20" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></polyline>'
    + '<polyline class="btt-chev" points="14.5,28 22,20.5 29.5,28" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></polyline>'
    + '</svg>';
  document.body.appendChild(btn);

  const CIRC = 2 * Math.PI * 20;
  const prog = btn.querySelector('.btt-prog');
  prog.style.strokeDasharray = CIRC.toFixed(1);
  prog.style.strokeDashoffset = CIRC.toFixed(1);

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = window.scrollY;
    btn.classList.toggle('visible', y > 600);
    const p = max > 0 ? Math.min(y / max, 1) : 0;
    prog.style.strokeDashoffset = (CIRC * (1 - p)).toFixed(1);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

})();

/* ============================================================
   STYLE CLUB EMAIL CAPTURE — sticky bar + mid-guide block
   EmailOctopus embed note: the EO script binds to the FIRST
   script[data-form] on the page only, so the same form cannot
   be embedded twice. Pages that already carry the real embed
   get lightweight "proxy" forms that copy the email into the
   real EO form and submit it (reCAPTCHA + handler stay EO's);
   success/error messages are mirrored back into the proxy.
   Pages with no embed get the real EO script inside the bar.
   Lead tracking: the existing inline observer (PR #284) fires
   dataLayer generate_lead on EO success — reused, not duplicated.
   ============================================================ */
(function () {
  var EO_FORM_ID = 'f7dd28b8-f957-11f1-8eca-ddb1b1294f67';
  var DISMISS_KEY = 'lookiq_email_bar_dismissed_until';
  var SUBSCRIBED_KEY = 'lookiq_style_club_subscribed';
  var path = window.location.pathname;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function realEoForm() {
    return document.querySelector('.emailoctopus-form');
  }

  function mirrorResult(proxyForm) {
    var msg = proxyForm.querySelector('.eo-proxy-msg');
    var success = document.querySelector('.emailoctopus-success-message');
    var error = document.querySelector('.emailoctopus-error-message');
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (success && success.textContent.trim()) {
        clearInterval(iv);
        lsSet(SUBSCRIBED_KEY, '1');
        if (msg) { msg.textContent = success.textContent.trim(); msg.className = 'eo-proxy-msg ok'; }
        proxyForm.classList.add('done');
        hideBarSoon();
      } else if (error && error.textContent.trim()) {
        clearInterval(iv);
        if (msg) { msg.textContent = error.textContent.trim(); msg.className = 'eo-proxy-msg err'; }
      } else if (tries > 60) {
        clearInterval(iv);
      }
    }, 500);
  }

  function wireProxyForm(form) {
    if (form.dataset.eoWired) return;
    form.dataset.eoWired = '1';
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var msg = form.querySelector('.eo-proxy-msg');
      var email = input ? input.value.trim() : '';
      if (!email || email.indexOf('@') < 1) {
        if (msg) { msg.textContent = 'Please enter a valid email address.'; msg.className = 'eo-proxy-msg err'; }
        return;
      }
      var waited = 0;
      (function attempt() {
        var real = realEoForm();
        var realInput = real ? real.querySelector('input[type="email"]') : null;
        if (real && realInput) {
          realInput.value = email;
          realInput.dispatchEvent(new Event('input', { bubbles: true }));
          realInput.dispatchEvent(new Event('change', { bubbles: true }));
          if (msg) { msg.textContent = 'Sending…'; msg.className = 'eo-proxy-msg'; }
          mirrorResult(form);
          if (typeof real.requestSubmit === 'function') real.requestSubmit();
          else real.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        } else if (waited < 20) {
          waited++;
          setTimeout(attempt, 250);
        } else if (msg) {
          msg.textContent = 'The signup form is still loading — please try again in a moment.';
          msg.className = 'eo-proxy-msg err';
        }
      })();
    });
  }

  function proxyFormHTML(buttonText) {
    return '<form class="eo-proxy-form" novalidate>'
      + '<input type="email" name="email" placeholder="Your email address" aria-label="Email address" autocomplete="email" required>'
      + '<button type="submit">' + buttonText + '</button>'
      + '<p class="eo-proxy-msg" role="status" aria-live="polite"></p>'
      + '</form>';
  }

  /* --- Mid-guide / mid-blog Style Club block (proxy form) --- */
  function injectMidBlock() {
    if (!/\/(guides|blog)\//.test(path)) return;
    if (document.querySelector('.eo-mid-block, .eo-proxy-form')) return;
    if (!document.querySelector('script[data-form="' + EO_FORM_ID + '"]')) return;
    var article = document.querySelector('.article-body') || document.querySelector('article') || document.querySelector('main');
    if (!article) return;
    var picks = article.querySelectorAll('.v5-pick');
    var anchor = null;
    if (picks.length >= 4) {
      anchor = picks[2];
    } else {
      var kids = Array.prototype.filter.call(article.children, function (el) {
        return el.offsetHeight > 0 && !el.classList.contains('v5-club');
      });
      if (kids.length < 6) return;
      anchor = kids[Math.floor(kids.length * 0.4)];
    }
    if (!anchor || !anchor.parentNode) return;
    var block = document.createElement('section');
    block.className = 'eo-mid-block';
    block.id = 'style-club-mid';
    block.setAttribute('aria-label', 'Join the LOOKIQ Style Club');
    block.innerHTML = '<div class="eo-mid-kicker">The Style Club</div>'
      + '<h3>Get 25 Amazon Fashion Finds Under $50 — free</h3>'
      + '<p>Join free and we will email the list, then one short edit a week: best-rated finds and price drops. No spam, ever.</p>'
      + proxyFormHTML('Send my free list');
    anchor.parentNode.insertBefore(block, anchor.nextSibling);
  }

  /* --- Sticky bottom email bar --- */
  var bar = null;
  var barDismissed = false;
  function hideBarSoon() {
    if (!bar) return;
    barDismissed = true;
    setTimeout(function () {
      bar.classList.remove('visible');
      document.body.classList.remove('has-email-bar');
    }, 4000);
  }

  function injectStickyBar() {
    if (/\/(contact|freebie-25-finds-under-50)(\.html)?$/.test(path)) return;
    if (/\/products\//.test(path)) return; /* PDP sticky buy bar wins */
    if (lsGet(SUBSCRIBED_KEY)) return;
    var dismissedUntil = parseInt(lsGet(DISMISS_KEY) || '0', 10);
    if (dismissedUntil && Date.now() < dismissedUntil) return;

    bar = document.createElement('div');
    bar.className = 'email-sticky-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Join the LOOKIQ Style Club');

    var hasEmbed = !!document.querySelector('script[data-form="' + EO_FORM_ID + '"]');
    var formHTML = hasEmbed
      ? proxyFormHTML('Send my free list')
      : '<div class="club-signup eo-signup eo-bar-signup"></div>';

    bar.innerHTML = '<div class="email-bar-inner">'
      + '<div class="email-bar-text"><strong>Get 25 Amazon Fashion Finds Under $50 — free.</strong>'
      + '<span>One short Style Club email a week. No spam.</span></div>'
      + formHTML
      + '<button type="button" class="email-bar-close" aria-label="Dismiss signup bar">&times;</button>'
      + '</div>';
    document.body.appendChild(bar);

    if (!hasEmbed) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://eocampaign1.com/form/' + EO_FORM_ID + '.js';
      s.setAttribute('data-form', EO_FORM_ID);
      bar.querySelector('.eo-bar-signup').appendChild(s);
    }

    bar.querySelector('.email-bar-close').addEventListener('click', function () {
      lsSet(DISMISS_KEY, String(Date.now() + 7 * 24 * 60 * 60 * 1000));
      barDismissed = true;
      bar.classList.remove('visible');
      document.body.classList.remove('has-email-bar');
    });

    var clubInView = false;
    var club = document.querySelector('.v5-club');
    if (club && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        clubInView = entries[0].isIntersecting;
        update();
      }, { threshold: 0.15 }).observe(club);
    }

    function update() {
      var show = !barDismissed && window.scrollY > 500 && !clubInView;
      bar.classList.toggle('visible', show);
      document.body.classList.toggle('has-email-bar', show);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* Mark subscribed + retire the bar when any EO form succeeds */
  function watchSuccess() {
    var obs = new MutationObserver(function () {
      var success = document.querySelector('.emailoctopus-success-message');
      if (success && success.textContent.trim()) {
        lsSet(SUBSCRIBED_KEY, '1');
        hideBarSoon();
        obs.disconnect();
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function init() {
    injectMidBlock();
    injectStickyBar();
    document.querySelectorAll('form.eo-proxy-form').forEach(wireProxyForm);
    watchSuccess();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ============================================================
   PDP STICKY BUY BAR — disclosure microcopy + full CTA label
   The bar itself already exists on all 149 PDPs and hides while
   the main Amazon CTA is in view; this only adds the affiliate
   disclosure line and the full "Check Price on Amazon" label.
   ============================================================ */
(function () {
  function init() {
    var bar = document.getElementById('mobile-sticky-bar');
    if (!bar || bar.querySelector('.sticky-bar-disclosure')) return;
    var btnLabel = bar.querySelector('.btn-sticky-buy span');
    if (btnLabel && btnLabel.textContent.trim() === 'Check Price') {
      btnLabel.textContent = 'Check Price on Amazon';
    }
    var note = document.createElement('div');
    note.className = 'sticky-bar-disclosure';
    note.textContent = 'Affiliate link — we may earn a commission at no extra cost to you.';
    bar.appendChild(note);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
