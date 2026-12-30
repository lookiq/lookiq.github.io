/* LOOKIQ "Watch the Look" videos.
   HOW TO ADD A NEW REEL (daily reels run): compress the final reel to
   720x1280, CRF 28, <=2MB, save as assets/videos/<product-id>.mp4 plus a
   540x960 WebP poster assets/videos/<product-id>-poster.webp, then add ONE
   entry at the TOP of LOOKIQ_VIDEOS below. Homepage shows the first 8;
   a PDP shows its video when a [data-wtl-product] container exists.
   Videos NEVER load on page view: poster image only, MP4 fetched on tap.
   SIGNATURE MUSIC + TEXT TEMPLATE (Boss order 2026-12-30): alternate the
   two Flow Music BGM masters so audience does not bore — Atelier Air /
   Cashmere Pulse (hidden_files/reels/signature-music/atelier-air-master.wav
   + cashmere-pulse-master.wav, -20 LUFS (Boss 2026-12-30: website sound softer), peak -3 dB, trim/fade to reel) — never Flow
   stock audio. Website 8 videos alternate 4+4 (odd=Atelier, even=Cashmere). Text = elegant lower-third only: LOOKIQ letterspaced (Poppins
   SemiBold), product name Playfair Display 600, italic hook, deep-plum
   gradient scrim (#630A38 family) + blush rule; end card brand + name +
   "Shop the look at lookiqfashion.com". NO prices in video text ever. */
var LOOKIQ_VIDEOS = [
  { id: "prettygarden-floral-puff-sleeve-mini-dress-black-white-flower", title: "PRETTYGARDEN Floral Puff Sleeve Mini Dress", description: "Watch the PRETTYGARDEN black and white floral puff sleeve mini dress styled in a Parisian-inspired quiet luxury look — an affordable Amazon fashion find curated by LOOKIQ.", uploadDate: "2026-12-30", duration: "PT10S" },
  { id: "vintage-cocktail-dress", title: "DRESSTELLS Vintage A-Line Cocktail Dress", description: "Watch the DRESSTELLS vintage A-line cocktail dress styled for an elegant evening look — a timeless Amazon party dress find curated by LOOKIQ.", uploadDate: "2026-12-30", duration: "PT10S" },
  { id: "btfbm-dusty-rose-satin-midi-skirt", title: "BTFBM Dusty Rose Satin Midi Skirt", description: "Watch the BTFBM dusty rose satin midi skirt styled with a black top for an expensive-looking quiet luxury outfit — an Amazon fashion find curated by LOOKIQ.", uploadDate: "2026-12-30", duration: "PT10S" },
  { id: "dream-pairs-strappy-stiletto-lace-up-heeled-sandals-hot-pink", title: "DREAM PAIRS Strappy Stiletto Sandals — Hot Pink", description: "Watch the DREAM PAIRS hot pink strappy stiletto lace-up heeled sandals styled for a bold party look — an Amazon heels find curated by LOOKIQ.", uploadDate: "2026-12-30", duration: "PT10S" },
  { id: "btfbm-high-neck-ruched-bodycon-mini-dress-peacock-blue", title: "BTFBM Ruched Bodycon Mini Dress — Peacock Blue", description: "Watch the BTFBM peacock blue high neck ruched bodycon mini dress styled for a striking evening look — an Amazon party dress find curated by LOOKIQ.", uploadDate: "2026-12-30", duration: "PT10S" },
  { id: "sam-edelman-lucca-loafers-french-burgundy", title: "Sam Edelman Lucca Loafers — French Burgundy", description: "Watch the Sam Edelman Lucca loafers in French burgundy styled for a polished quiet luxury outfit — an Amazon designer shoe find curated by LOOKIQ.", uploadDate: "2026-12-30", duration: "PT10S" },
  { id: "grace-karin-cap-sleeve-bodycon-midi-dress-royal-blue", title: "GRACE KARIN Bodycon Midi Dress — Royal Blue", description: "Watch the GRACE KARIN royal blue cap sleeve bodycon midi dress styled for an elegant occasion look — an Amazon dress find curated by LOOKIQ.", uploadDate: "2026-12-30", duration: "PT10S" },
  { id: "missnine-bow-flap-evening-bag-gold", title: "Missnine Bow Flap Evening Bag — Gold", description: "Watch the Missnine gold bow flap evening bag styled for a glamorous night-out look — an Amazon evening bag find curated by LOOKIQ.", uploadDate: "2026-12-30", duration: "PT10S" }
];
(function () {
  var base = location.pathname.indexOf("/products/") > -1 ? "../" : "";
  function card(v) {
    var el = document.createElement("article");
    el.className = "wtl-card";
    el.innerHTML =
      '<div class="wtl-media">' +
      '<img src="' + base + "assets/videos/" + v.id + '-poster.webp?v=2" alt="' + v.title + ' styled look video poster" loading="lazy" decoding="async" width="540" height="960">' +
      '<button type="button" class="wtl-play" aria-label="Play video: ' + v.title + '">' +
      '<span aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="#8E1150"><path d="M6 4l14 8-14 8z"/></svg></span></button></div>' +
      '<div class="wtl-body"><h3><a href="' + base + "products/" + v.id + '">' + v.title + "</a></h3>" +
      '<a class="wtl-shop" href="' + base + "products/" + v.id + '">Shop the look &rarr;</a></div>';
    el.querySelector(".wtl-play").addEventListener("click", function () {
      var media = el.querySelector(".wtl-media");
      media.innerHTML = '<video src="' + base + "assets/videos/" + v.id + '.mp4?v=4" poster="' + base +
        "assets/videos/" + v.id + '-poster.webp?v=2" controls autoplay playsinline preload="auto" aria-label="' + v.title + ' video"></video>';
    });
    return el;
  }
  document.querySelectorAll("[data-wtl-grid]").forEach(function (grid) {
    LOOKIQ_VIDEOS.slice(0, 8).forEach(function (v) { grid.appendChild(card(v)); });
  });
  document.querySelectorAll("[data-wtl-product]").forEach(function (box) {
    var v = LOOKIQ_VIDEOS.find(function (x) { return x.id === box.getAttribute("data-wtl-product"); });
    if (v) box.appendChild(card(v)); else box.remove();
  });
})();
