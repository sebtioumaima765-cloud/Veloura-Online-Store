const WHATSAPP_NUMBER = "213696568487";

/* ================= PRODUCTS =================
   category: all | watches | perfumes | accessories | makeup | gifts
   name / description: نص بكل لغة (ar / fr / en)
*/
const products = [
  {
    id: 1,
    category: "watches",
    price: 1800,
    name: {
      ar: "طقم ساعة وإكسسوارات أنيق",
      fr: "Set montre & accessoires élégant",
      en: "Elegant Watch & Accessories Set"
    },
    description: {
      ar: "طقم أنثوي أنيق يتكوّن من ساعة وإكسسوارات متناسقة، اختيار جميل لكِ أو كهدية مميزة. السعر للطقم كامل.",
      fr: "Un set féminin élégant composé d'une montre et d'accessoires assortis, un joli choix pour vous ou en cadeau. Le prix est pour le set complet.",
      en: "An elegant feminine set with a watch and matching accessories — a lovely pick for yourself or a special gift. Price is for the complete set."
    },
    image: "assets/first-product.jpg"
  }
];

/* ================= TRANSLATIONS ================= */
const T = {
  ar: {
    dir: "rtl", title: "Veloura | تفاصيل صغيرة، أناقة كبيرة", currency: "دج", arrow: "←",
    announce: "♡ مرحباً بكِ في Veloura — لمستكِ الجميلة تبدأ من هنا ♡",
    brand_tag: "الجمال في كل تفصيلة",
    nav_home: "الرئيسية", nav_shop: "المتجر", nav_cats: "الأقسام", nav_contact: "تواصلي معنا",
    shop_now: "تسوّقي الآن",
    hero_eyebrow: "هدية صغيرة، حب كبير",
    hero_title: "لأنكِ تستحقين<br><em>كل الأشياء الجميلة</em>",
    hero_text: "اكتشفي اختياراتنا اللطيفة من الساعات، العطور، الإكسسوارات والهدايا. تفاصيل صغيرة تصنع فرقاً كبيراً.",
    hero_btn: "اكتشفي المجموعة",
    hero_note: "اختيارات أنيقة بأسعار لطيفة",
    sticker: "صُنع<br>بحب ♡",
    hero_glow: "إشراقتكِ كل يوم",
    cats_eyebrow: "اعثري على المفضّل لديكِ", cats_title: "تسوّقي حسب القسم", cats_sub: "اختاري ما يشبه ذوقكِ ♡",
    cat_all: "الكل", cat_watches: "ساعات", cat_perfumes: "عطور", cat_accessories: "إكسسوارات", cat_makeup: "مكياج", cat_gifts: "هدايا",
    shop_eyebrow: "مختارات فيلورا", shop_title: "اختياراتنا لكِ",
    empty: "لا توجد منتجات في هذا القسم حالياً ♡",
    promise1_t: "طلب سهل وسريع", promise1_s: "اطلبي مباشرة عبر واتساب",
    promise2_t: "تأكيد قبل الإرسال", promise2_s: "نتواصل معكِ لتأكيد التفاصيل",
    promise3_t: "دفع على مرحلتين", promise3_s: "50% عند الطلب و50% عند الاستلام",
    contact_eyebrow: "لنبقَ على تواصل", contact_title: "يسعدنا تواصلكِ معنا",
    contact_text: "للاستفسار عن المنتجات والطلبات، راسلينا وسنكون معكِ بكل حب.",
    footer_slogan: "تفاصيل صغيرة، أناقة كبيرة ♡", rights: "جميع الحقوق محفوظة.",
    new_tag: "اختيارنا لكِ ♡", view_link: "التفاصيل ←", view: "عرض", close: "إغلاق",
    qty: "الكمية", order_btn: "اطلبي الآن عبر WhatsApp",
    pay_note: "الدفع: 50% عربون عند الطلب و50% عند استلام الطلب.",
    wa_hello: "مرحباً Veloura ♡ أريد طلب هذا المنتج:", wa_product: "المنتج", wa_price: "السعر", wa_qty: "الكمية",
    wa_total: "المجموع", wa_deposit: "العربون (50%)", wa_rest: "والباقي عند الاستلام",
    wa_confirm: "من فضلكم تواصلوا معي لتأكيد الطلب والتوصيل."
  },
  fr: {
    dir: "ltr", title: "Veloura | Petits détails, grande élégance", currency: "DA", arrow: "→",
    announce: "♡ Bienvenue chez Veloura — votre jolie touche commence ici ♡",
    brand_tag: "LA BEAUTÉ DANS CHAQUE DÉTAIL",
    nav_home: "Accueil", nav_shop: "Boutique", nav_cats: "Catégories", nav_contact: "Contact",
    shop_now: "Acheter",
    hero_eyebrow: "UN PETIT CADEAU, BEAUCOUP D'AMOUR",
    hero_title: "Parce que vous méritez<br><em>toutes les belles choses</em>",
    hero_text: "Découvrez notre sélection de montres, parfums, accessoires et cadeaux. De petits détails qui font une grande différence.",
    hero_btn: "Découvrir la collection",
    hero_note: "Des pièces élégantes à petits prix",
    sticker: "fait<br>avec ♡",
    hero_glow: "VOTRE ÉCLAT AU QUOTIDIEN",
    cats_eyebrow: "TROUVEZ VOTRE FAVORI", cats_title: "Shopping par catégorie", cats_sub: "Choisissez ce qui vous ressemble ♡",
    cat_all: "Tout", cat_watches: "Montres", cat_perfumes: "Parfums", cat_accessories: "Accessoires", cat_makeup: "Maquillage", cat_gifts: "Cadeaux",
    shop_eyebrow: "LA SÉLECTION VELOURA", shop_title: "Nos choix pour vous",
    empty: "Aucun produit dans cette catégorie pour le moment ♡",
    promise1_t: "Commande simple et rapide", promise1_s: "Commandez directement via WhatsApp",
    promise2_t: "Confirmation avant l'envoi", promise2_s: "Nous vous contactons pour confirmer les détails",
    promise3_t: "Paiement en deux temps", promise3_s: "50 % à la commande et 50 % à la réception",
    contact_eyebrow: "RESTONS EN CONTACT", contact_title: "Nous serions ravies de vous lire",
    contact_text: "Pour toute question sur les produits ou les commandes, écrivez-nous, nous serons là avec plaisir.",
    footer_slogan: "Petits détails, grande élégance ♡", rights: "Tous droits réservés.",
    new_tag: "Notre coup de cœur ♡", view_link: "Détails →", view: "Voir", close: "Fermer",
    qty: "Quantité", order_btn: "Commander via WhatsApp",
    pay_note: "Paiement : 50 % d'acompte à la commande et 50 % à la réception.",
    wa_hello: "Bonjour Veloura ♡ Je souhaite commander ce produit :", wa_product: "Produit", wa_price: "Prix", wa_qty: "Quantité",
    wa_total: "Total", wa_deposit: "Acompte (50 %)", wa_rest: "Reste à la réception",
    wa_confirm: "Merci de me contacter pour confirmer la commande et la livraison."
  },
  en: {
    dir: "ltr", title: "Veloura | Small details, big elegance", currency: "DZD", arrow: "→",
    announce: "♡ Welcome to Veloura — your beautiful touch starts here ♡",
    brand_tag: "BEAUTY IN EVERY DETAIL",
    nav_home: "Home", nav_shop: "Shop", nav_cats: "Categories", nav_contact: "Contact",
    shop_now: "Shop now",
    hero_eyebrow: "A LITTLE GIFT, A LOT OF LOVE",
    hero_title: "Because you deserve<br><em>all the beautiful things</em>",
    hero_text: "Discover our sweet picks of watches, perfumes, accessories and gifts. Small details that make a big difference.",
    hero_btn: "Explore the collection",
    hero_note: "Elegant picks at lovely prices",
    sticker: "made<br>with ♡",
    hero_glow: "YOUR EVERYDAY GLOW",
    cats_eyebrow: "FIND YOUR FAVOURITE", cats_title: "Shop by category", cats_sub: "Pick what suits your taste ♡",
    cat_all: "All", cat_watches: "Watches", cat_perfumes: "Perfumes", cat_accessories: "Accessories", cat_makeup: "Makeup", cat_gifts: "Gifts",
    shop_eyebrow: "THE VELOURA EDIT", shop_title: "Our picks for you",
    empty: "No products in this category right now ♡",
    promise1_t: "Easy & fast ordering", promise1_s: "Order directly via WhatsApp",
    promise2_t: "Confirmation before shipping", promise2_s: "We contact you to confirm the details",
    promise3_t: "Two-step payment", promise3_s: "50% when ordering and 50% on delivery",
    contact_eyebrow: "LET'S STAY CONNECTED", contact_title: "We'd love to hear from you",
    contact_text: "For questions about products and orders, message us and we'll be happy to help.",
    footer_slogan: "Small details, big elegance ♡", rights: "All rights reserved.",
    new_tag: "Our pick for you ♡", view_link: "Details →", view: "View", close: "Close",
    qty: "Quantity", order_btn: "Order now via WhatsApp",
    pay_note: "Payment: 50% deposit when ordering and 50% on delivery.",
    wa_hello: "Hello Veloura ♡ I'd like to order this product:", wa_product: "Product", wa_price: "Price", wa_qty: "Quantity",
    wa_total: "Total", wa_deposit: "Deposit (50%)", wa_rest: "Remaining on delivery",
    wa_confirm: "Please contact me to confirm the order and delivery."
  }
};

function countLabel(n) {
  if (lang === "ar") return `${n} منتج`;
  if (lang === "fr") return `${n} produit${n > 1 ? "s" : ""}`;
  return `${n} product${n !== 1 ? "s" : ""}`;
}

/* ================= STATE ================= */
const grid = document.getElementById("productGrid");
const count = document.getElementById("productCount");
const empty = document.getElementById("emptyState");
const modal = document.getElementById("productModal");
let lang = "ar";
let activeCategory = "all";
let selectedProduct = null;

try {
  const saved = localStorage.getItem("veloura_lang");
  if (saved && T[saved]) lang = saved;
} catch (e) {}

function t(key) { return (T[lang] && T[lang][key]) || T.ar[key] || key; }

function money(value) {
  return Number(value).toLocaleString("fr-FR") + " " + t("currency");
}

/* ================= LANGUAGE ================= */
function applyLang() {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = T[lang].dir;
  document.title = t("title");

  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.getElementById("closeModal").setAttribute("aria-label", t("close"));
  document.querySelectorAll(".lang button").forEach(b => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });

  renderProducts();
  if (selectedProduct && modal.classList.contains("show")) fillModal();
}

function setLang(code) {
  if (!T[code] || code === lang) return;
  lang = code;
  try { localStorage.setItem("veloura_lang", lang); } catch (e) {}
  applyLang();
}

document.querySelectorAll(".lang button").forEach(b => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});

/* ================= SHOP ================= */
function renderProducts() {
  const visible = activeCategory === "all" ? products : products.filter(p => p.category === activeCategory);
  count.textContent = countLabel(visible.length);
  empty.hidden = visible.length !== 0;
  grid.innerHTML = visible.map(p => `
    <article class="product-card" data-id="${p.id}" tabindex="0" aria-label="${t("view")} ${p.name[lang]}">
      <div class="product-image"><img src="${p.image}" alt="${p.name[lang]}" loading="lazy"><span class="new-tag">${t("new_tag")}</span></div>
      <div class="product-details"><span class="product-category">${t("cat_" + p.category)}</span><h3>${p.name[lang]}</h3>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><span class="view-link">${t("view_link")}</span></div>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => openProduct(Number(card.dataset.id)));
    card.addEventListener("keydown", e => { if (e.key === "Enter") openProduct(Number(card.dataset.id)); });
  });
}

function fillModal() {
  const p = selectedProduct;
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = p.name[lang];
  document.getElementById("modalCategory").textContent = t("cat_" + p.category);
  document.getElementById("modalName").textContent = p.name[lang];
  document.getElementById("modalDescription").textContent = p.description[lang];
  document.getElementById("modalPrice").textContent = money(p.price);
}

function openProduct(id) {
  selectedProduct = products.find(p => p.id === id);
  if (!selectedProduct) return;
  fillModal();
  document.getElementById("quantity").value = 1;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeProduct() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});
document.getElementById("closeModal").addEventListener("click", closeProduct);
modal.addEventListener("click", e => { if (e.target.id === "productModal") closeProduct(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeProduct(); });

document.getElementById("minusQty").addEventListener("click", () => {
  const q = document.getElementById("quantity");
  q.value = Math.max(1, Number(q.value || 1) - 1);
});
document.getElementById("plusQty").addEventListener("click", () => {
  const q = document.getElementById("quantity");
  q.value = Math.min(99, Number(q.value || 1) + 1);
});

document.getElementById("orderNow").addEventListener("click", () => {
  if (!selectedProduct) return;
  const quantity = Math.max(1, Math.min(99, Number(document.getElementById("quantity").value) || 1));
  const total = selectedProduct.price * quantity;
  const deposit = Math.ceil(total / 2);
  const message = [
    t("wa_hello"),
    `${t("wa_product")}: ${selectedProduct.name[lang]}`,
    `${t("wa_price")}: ${money(selectedProduct.price)}`,
    `${t("wa_qty")}: ${quantity}`,
    `${t("wa_total")}: ${money(total)}`,
    `${t("wa_deposit")}: ${money(deposit)}`,
    `${t("wa_rest")}: ${money(total - deposit)}`,
    t("wa_confirm")
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();

/* ================= SCROLL REVEAL ================= */
(function () {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
})();

/* ================= SPARKLES BACKGROUND ================= */
(function () {
  const canvas = document.getElementById("sparkles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const glyphs = ["✦", "✧", "♡", "✿", "✦", "·"];
  const colors = ["#ff8fc0", "#b99bff", "#ffb98a", "#8ecbff", "#ffffff", "#ff6fae"];
  let w = 0, h = 0, parts = [];

  function make(initial) {
    return {
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 30,
      s: 9 + Math.random() * 20,
      v: 0.15 + Math.random() * 0.5,
      sway: Math.random() * Math.PI * 2,
      amp: 6 + Math.random() * 22,
      g: glyphs[Math.floor(Math.random() * glyphs.length)],
      c: colors[Math.floor(Math.random() * colors.length)],
      a: Math.random() * Math.PI * 2,
      ta: 0.015 + Math.random() * 0.03
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, Math.max(24, (w * h) / 26000)));
    parts = Array.from({ length: n }, () => make(true));
    if (reduce) draw(false);
  }

  function draw(step) {
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      if (step) { p.y -= p.v; p.sway += 0.012; p.a += p.ta; }
      const x = p.x + Math.sin(p.sway) * p.amp;
      ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(p.a));
      ctx.fillStyle = p.c;
      ctx.font = p.s + "px serif";
      ctx.fillText(p.g, x, p.y);
      if (p.y < -40) Object.assign(p, make(false));
    }
    ctx.globalAlpha = 1;
  }

  function loop() { draw(true); requestAnimationFrame(loop); }

  window.addEventListener("resize", resize);
  resize();
  if (!reduce) requestAnimationFrame(loop);

  // soft glow that follows the cursor (desktop only)
  const glow = document.querySelector(".cursor-glow");
  if (glow && !reduce && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", e => {
      glow.style.opacity = "1";
      glow.style.transform = `translate(${e.clientX - 190}px, ${e.clientY - 190}px)`;
    }, { passive: true });
  }
})();

/* ================= START ================= */
applyLang();
