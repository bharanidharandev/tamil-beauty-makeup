"use strict";

// Add the country code and business number as digits only before launch.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

// Sample fancy-store listings. Replace image URLs with files in images/ when ready.
const fancyProducts = [
  {
    name: "Golden Hour Earrings",
    category: "Earrings",
    price: 349,
    description: "A delicate golden detail for everyday outfits and special plans.",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Gold earrings with a refined, elegant finish",
    badge: "Everyday favourite"
  },
  {
    name: "Blush Bloom Bangles",
    category: "Bangles",
    price: 499,
    description: "A pretty little stack to add a soft finishing touch.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=82",
    imageAlt: "A collection of decorative bangles",
    badge: "Lovely detail"
  },
  {
    name: "Petal Charm Bracelet",
    category: "Bracelets",
    price: 299,
    description: "A fine bracelet with a little charm for your day-to-day.",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=82",
    imageAlt: "A delicate bracelet displayed on a light background",
    badge: "Little favourite"
  },
  {
    name: "Pearl-Kissed Hair Clip",
    category: "Hair Accessories",
    price: 199,
    description: "An easy, pretty way to finish your favourite look.",
    image: "https://images.unsplash.com/photo-1590548784585-643d2b9f2925?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Pearl hair accessories",
    badge: "Easy elegance"
  },
  {
    name: "Everyday Glam Pouch",
    category: "Fashion Accessories",
    price: 449,
    description: "Keep your little beauty essentials close at hand.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=82",
    imageAlt: "A small fashion accessory pouch",
    badge: "On the go"
  },
  {
    name: "Rose Gold Statement Set",
    category: "Jewellery Sets",
    price: 899,
    description: "A coordinated set for celebrations and dressed-up days.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Rose gold jewellery set",
    badge: "Special occasion"
  }
];

// Sample beauty and jewellery products; update names, prices and categories here.
const beautyProducts = [
  {
    name: "Maharani Pearl Jewellery Set",
    category: "Jewellery Sets",
    price: 1499,
    description: "A graceful pearl-inspired set for your most beautiful moments.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Traditional-inspired jewellery set",
    badge: "Jewellery"
  },
  {
    name: "Rose Garden Necklace Set",
    category: "Necklace Sets",
    price: 1299,
    description: "A graceful necklace set with a softly romantic finish.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=82",
    imageAlt: "A necklace and matching jewellery pieces",
    badge: "Curated pick"
  },
  {
    name: "Golden Hour Earrings",
    category: "Earrings",
    price: 349,
    description: "A lightweight finishing touch, lovely from day to evening.",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Elegant gold earrings",
    badge: "Everyday favourite"
  },
  {
    name: "Bridal Radiance Set",
    category: "Bridal Jewellery",
    price: 2499,
    description: "A statement set for the day you will always remember.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Bridal-style necklace and jewellery",
    badge: "Bridal edit"
  },
  {
    name: "Velvet Lip Colour",
    category: "Beauty Products",
    price: 399,
    description: "A soft, wearable pop of colour for everyday moments.",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=82",
    imageAlt: "A lipstick in a soft rose shade",
    badge: "Beauty pick"
  },
  {
    name: "Daily Dew Face Cream",
    category: "Beauty Products",
    price: 529,
    description: "A lovely little step for your feel-good skincare ritual.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Skincare cream and beauty essentials",
    badge: "Self-care"
  },
  {
    name: "Soft Touch Brush Set",
    category: "Makeup Accessories",
    price: 649,
    description: "Soft, handy brushes for all those finishing touches.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Makeup brushes and beauty tools",
    badge: "Beauty tools"
  },
  {
    name: "Rose Edit Makeup Kit",
    category: "Makeup Accessories",
    price: 1199,
    description: "A sweet set of beauty basics to take wherever you go.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=82",
    imageAlt: "A collection of makeup products and brushes",
    badge: "Lovely set"
  },
  {
    name: "Pearl Drop Earrings",
    category: "Earrings",
    price: 399,
    description: "A classic little detail for celebrations and everyday wear.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=82",
    imageAlt: "Pearl drop earrings",
    badge: "Timeless"
  }
];

// Sample parlour menu. All displayed rates are editable placeholders in rupees.
const makeupServices = [
  {
    group: "Beauty Essentials",
    items: [
      { name: "Eyebrow Threading", price: 50 },
      { name: "Upper Lip Threading", price: 30 },
      { name: "Fruit Facial", price: 699 },
      { name: "Gold Facial", price: 999 },
      { name: "Express Cleanup", price: 399 },
      { name: "Fruit Cleanup", price: 499 },
      { name: "Face Bleach", price: 299 },
      { name: "Full Arms Waxing", price: 399 },
      { name: "Full Legs Waxing", price: 599 }
    ]
  },
  {
    group: "Hair & Draping",
    items: [
      { name: "Simple Hair Styling", price: 799 },
      { name: "Party Hair Styling", price: 1499 },
      { name: "Saree Draping", price: 599 }
    ]
  },
  {
    group: "Makeup Moments",
    items: [
      { name: "Party Makeup", price: 2499 },
      { name: "Engagement Makeup", price: 4999 },
      { name: "Bridal Makeup", price: 9999 }
    ]
  }
];

const formatPrice = (price) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(price);

function createFallbackImage(label) {
  const safeLabel = label.replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="700" viewBox="0 0 640 700"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#f6effa"/><stop offset="1" stop-color="#f5e5ef"/></linearGradient></defs><rect width="640" height="700" fill="url(#bg)"/><circle cx="320" cy="275" r="95" fill="#e5d6ef"/><path d="M285 276c0-20 15-35 35-35s35 15 35 35-15 35-35 35-35-15-35-35Zm-89 222c10-82 43-123 89-123s79 41 89 123" fill="none" stroke="#76549b" stroke-width="8" stroke-linecap="round"/><text x="320" y="575" text-anchor="middle" fill="#574268" font-family="Arial,sans-serif" font-size="24">${safeLabel}</text><text x="320" y="615" text-anchor="middle" fill="#887494" font-family="Arial,sans-serif" font-size="15">Tamil Beauty Makeup</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createProductCard(product, index) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.style.animationDelay = `${Math.min(index * 45, 270)}ms`;

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image-wrap";
  const image = document.createElement("img");
  image.className = "product-image";
  image.src = product.image;
  image.alt = product.imageAlt;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("load", () => image.classList.add("is-loaded"), { once: true });
  image.addEventListener("error", () => {
    image.src = createFallbackImage(product.category);
    image.alt = `${product.category} image placeholder`;
    image.classList.add("is-loaded");
  }, { once: true });
  if (image.complete && image.naturalWidth > 0) image.classList.add("is-loaded");

  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = product.badge;
  imageWrap.append(image, badge);

  const info = document.createElement("div");
  info.className = "product-info";
  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;
  const name = document.createElement("h3");
  name.textContent = product.name;
  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = product.description;
  const buyRow = document.createElement("div");
  buyRow.className = "product-buy-row";
  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = formatPrice(product.price);
  const orderButton = document.createElement("button");
  orderButton.type = "button";
  orderButton.className = "whatsapp-button";
  orderButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3.5 20l.9-4.4a8.4 8.4 0 1 1 16.1-3.9Z"></path></svg> Order on WhatsApp';
  orderButton.addEventListener("click", () => {
    openWhatsApp(`Hello Tamil Beauty Makeup! I would like to enquire about ${product.name} (${formatPrice(product.price)}). Could you please share more details and availability?`);
  });
  buyRow.append(price, orderButton);
  info.append(category, name, description, buyRow);
  card.append(imageWrap, info);
  return card;
}

function renderCatalogue() {
  const page = document.body.dataset.page;
  const isFancy = page === "fancy";
  const products = isFancy ? fancyProducts : beautyProducts;
  const grid = document.querySelector("[data-product-grid]");
  const filterList = document.querySelector("[data-filter-list]");
  const search = document.querySelector("[data-product-search]");
  const resultCount = document.querySelector("[data-result-count]");
  const emptyState = document.querySelector("[data-empty-state]");
  if (!grid || !filterList || !search || !resultCount || !emptyState) return;

  let activeCategory = "all";
  const categories = ["all", ...new Set(products.map((product) => product.category))];
  filterList.replaceChildren();
  categories.forEach((category, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${index === 0 ? " is-active" : ""}`;
    button.dataset.filter = category;
    button.setAttribute("aria-pressed", String(index === 0));
    button.textContent = index === 0 ? "All items" : category;
    button.addEventListener("click", () => {
      activeCategory = category;
      filterList.querySelectorAll(".filter-chip").forEach((chip) => {
        const selected = chip === button;
        chip.classList.toggle("is-active", selected);
        chip.setAttribute("aria-pressed", String(selected));
      });
      render();
    });
    filterList.append(button);
  });

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const matching = products.filter((product) => {
      const categoryMatches = activeCategory === "all" || product.category === activeCategory;
      const searchText = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase();
      return categoryMatches && searchText.includes(query);
    });
    grid.replaceChildren(...matching.map((product, index) => createProductCard(product, index)));
    resultCount.textContent = `Showing ${matching.length} ${matching.length === 1 ? "item" : "items"}`;
    emptyState.hidden = matching.length > 0;
  }

  search.addEventListener("input", render);
  render();
}

function renderServiceMenu() {
  const target = document.querySelector("[data-service-groups]");
  if (!target) return;
  makeupServices.forEach((group) => {
    const section = document.createElement("section");
    section.className = "service-group";
    const heading = document.createElement("h3");
    heading.textContent = group.group;
    section.append(heading);
    group.items.forEach((service) => {
      const row = document.createElement("div");
      row.className = "service-row";
      const name = document.createElement("span");
      name.className = "service-name";
      name.textContent = service.name;
      const price = document.createElement("span");
      price.className = "service-price";
      price.textContent = formatPrice(service.price);
      const enquire = document.createElement("button");
      enquire.type = "button";
      enquire.className = "service-enquire";
      enquire.textContent = "Enquire";
      enquire.addEventListener("click", () => {
        openWhatsApp(`Hello Tamil Beauty Makeup! I would like to enquire about ${service.name} (${formatPrice(service.price)}). Could you please share availability and appointment details?`);
      });
      row.append(name, price, enquire);
      section.append(row);
    });
    target.append(section);
  });
}

function createWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
  window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

function initializePage() {
  document.querySelectorAll(".brand-logo").forEach((logo) => {
    const hideMissingLogo = () => { logo.hidden = true; };
    logo.addEventListener("error", hideMissingLogo, { once: true });
    if (logo.complete && logo.naturalWidth === 0) hideMissingLogo();
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
      primaryNav.classList.toggle("is-open", !expanded);
    });
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  document.querySelectorAll("[data-whatsapp='general']").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openWhatsApp("Hello Tamil Beauty Makeup! I would like to know more about your products and services.");
    });
  });
  document.querySelectorAll("[data-current-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });

  renderCatalogue();
  renderServiceMenu();
}

initializePage();
