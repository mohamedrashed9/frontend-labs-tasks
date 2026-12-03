const DELIVERY_FEE = 3;
const FREE_DELIVERY_MIN = 20;
const OPEN_HOUR = 7;
const CLOSE_HOUR = 23;

const PROMO_CODES = {
  PIXEL10: { type: "percent", value: 10 },
  WELCOME5: { type: "fixed", value: 5 },
};

const plate = `
  <ellipse cx="180" cy="228" rx="130" ry="18" fill="var(--color-plate-shadow)" />
  <ellipse cx="180" cy="222" rx="128" ry="16" fill="var(--color-white)" />`;

const ILLUSTRATIONS = {
  espresso: `
    <circle cx="295" cy="50" r="95" fill="var(--color-media-circle)" />
    <g stroke="var(--color-primary)" stroke-width="5" fill="none" stroke-linecap="round">
      <path d="M148 40 c-10 12 10 22 0 36" />
      <path d="M178 32 c-10 12 10 22 0 36" />
      <path d="M208 40 c-10 12 10 22 0 36" />
    </g>
    <ellipse cx="182" cy="220" rx="112" ry="18" fill="var(--color-plate-shadow)" />
    <ellipse cx="180" cy="214" rx="110" ry="16" fill="var(--color-white)" />
    <path d="M252 125 a26 26 0 1 1 0 52" stroke="var(--color-white)" stroke-width="14" fill="none" />
    <path d="M108 112 h144 v40 c0 34 -26 52 -54 52 h-36 c-28 0 -54 -18 -54 -52 z" fill="var(--color-white)" />
    <ellipse cx="180" cy="112" rx="72" ry="12" fill="var(--color-dark)" />
    <ellipse cx="180" cy="113" rx="60" ry="8" fill="var(--color-coffee)" />`,

  latte: `
    <circle cx="60" cy="240" r="95" fill="var(--color-media-circle)" />
    <ellipse cx="180" cy="225" rx="95" ry="14" fill="var(--color-shadow)" />
    <path d="M124 48 h112 l-10 170 h-92 z" fill="var(--color-white)" />
    <path d="M131 82 h98 l-4 64 h-90 z" fill="var(--color-latte)" />
    <path d="M135 146 h90 l-4 66 h-82 z" fill="var(--color-coffee)" />
    <ellipse cx="180" cy="50" rx="56" ry="6" fill="var(--color-cream)" />
    <line x1="212" y1="4" x2="186" y2="138" stroke="var(--color-berry)" stroke-width="8" stroke-linecap="round" />`,

  croissant: `
    <circle cx="295" cy="60" r="90" fill="var(--color-media-circle)" />
    ${plate}
    <g stroke="var(--color-pastry-dark)" stroke-width="2">
      <ellipse cx="88" cy="182" rx="40" ry="26" transform="rotate(25 88 182)" fill="var(--color-pastry)" />
      <ellipse cx="272" cy="182" rx="40" ry="26" transform="rotate(-25 272 182)" fill="var(--color-pastry)" />
      <ellipse cx="128" cy="150" rx="34" ry="48" fill="var(--color-pastry)" />
      <ellipse cx="232" cy="150" rx="34" ry="48" fill="var(--color-pastry)" />
      <ellipse cx="180" cy="140" rx="46" ry="66" fill="var(--color-pastry-light)" />
      <path d="M160 80 c-14 40 -14 80 0 120 M200 80 c14 40 14 80 0 120" fill="none" />
    </g>`,

  cheesecake: `
    <circle cx="60" cy="55" r="100" fill="var(--color-media-circle)" />
    ${plate}
    <rect x="98" y="168" width="164" height="36" fill="var(--color-primary)" />
    <rect x="98" y="118" width="164" height="50" fill="var(--color-cake-cream)" />
    <path d="M98 104 q0 -10 10 -10 h144 q10 0 10 10 v20 h-164 z" fill="var(--color-berry)" />
    <g fill="var(--color-berry)">
      <rect x="116" y="120" width="12" height="26" rx="6" />
      <rect x="160" y="120" width="12" height="38" rx="6" />
      <rect x="226" y="120" width="12" height="22" rx="6" />
    </g>
    <g fill="var(--color-berry-dark)">
      <circle cx="132" cy="86" r="12" />
      <circle cx="180" cy="80" r="12" />
      <circle cx="228" cy="86" r="12" />
    </g>`,
};

const PRODUCTS = [
  { id: "espresso", name: "Espresso", price: 3, description: "Rich, bold, and served hot." },
  { id: "latte", name: "Latte", price: 4, description: "Rich, bold, and served hot." },
  { id: "croissant", name: "Bitter Croissant", price: 3, description: "Rich, bold, and served hot." },
  { id: "cheesecake", name: "Berry Cheesecake", price: 6, description: "Rich, bold, and served hot." },
];

const state = {
  quantities: Object.fromEntries(PRODUCTS.map((product) => [product.id, 0])),
  promo: null,
};

const $ = (selector) => document.querySelector(selector);

const elements = {
  menuGrid: $("#menuGrid"),
  orderItems: $("#orderItems"),
  cafeStatus: $("#cafeStatus"),
  subtotalRow: $("#subtotalRow"),
  deliveryRow: $("#deliveryRow"),
  totalRow: $("#totalRow"),
  subtotal: $("#subtotal"),
  delivery: $("#delivery"),
  discount: $("#discount"),
  total: $("#total"),
  userName: $("#userName"),
  dialog: $("#dialog"),
  dialogTitle: $("#dialogTitle"),
  dialogInput: $("#dialogInput"),
  dialogHint: $("#dialogHint"),
  toast: $("#toast"),
};

const formatPrice = (amount) => `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;

function renderMenu() {
  elements.menuGrid.innerHTML = PRODUCTS.map(
    (product) => `
      <article class="product-card">
        <div class="product-card__media">
          <svg viewBox="0 0 360 270" role="img" aria-label="${product.name}">
            <rect width="360" height="270" fill="var(--color-media-bg)" />
            ${ILLUSTRATIONS[product.id]}
          </svg>
        </div>
        <div class="product-card__body">
          <div class="product-card__head">
            <h3 class="product-card__name">${product.name}</h3>
            <span class="product-card__price">${formatPrice(product.price)}</span>
          </div>
          <p class="product-card__desc">${product.description}</p>
          <div class="product-card__foot">
            <span>In order : <span class="product-card__count" data-count="${product.id}">0</span></span>
            <button class="btn btn--primary btn--sm" type="button" data-action="add" data-id="${product.id}">
              <i class="fa-solid fa-plus"></i> Add
            </button>
          </div>
        </div>
      </article>`
  ).join("");
}

function calculateTotals() {
  const subtotal = PRODUCTS.reduce(
    (sum, product) => sum + product.price * state.quantities[product.id],
    0
  );
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;

  let discount = 0;
  if (state.promo && subtotal > 0) {
    discount =
      state.promo.type === "percent" ? (subtotal * state.promo.value) / 100 : state.promo.value;
    discount = Math.min(discount, subtotal);
  }

  return { subtotal, delivery, discount, total: subtotal + delivery - discount };
}

function renderOrder() {
  const orderedProducts = PRODUCTS.filter((product) => state.quantities[product.id] > 0);

  elements.orderItems.innerHTML = orderedProducts
    .map(
      (product) => `
        <li class="order-item">
          <span>${product.name}</span>
          <span class="order-item__qty">
            <button class="qty-btn" type="button" data-action="remove" data-id="${product.id}" aria-label="Remove one ${product.name}">
              <i class="fa-solid fa-minus"></i>
            </button>
            <strong>${state.quantities[product.id]}</strong>
            <button class="qty-btn" type="button" data-action="add" data-id="${product.id}" aria-label="Add one ${product.name}">
              <i class="fa-solid fa-plus"></i>
            </button>
          </span>
        </li>`
    )
    .join("");

  PRODUCTS.forEach((product) => {
    document.querySelector(`[data-count="${product.id}"]`).textContent = state.quantities[product.id];
  });

  const { subtotal, delivery, discount, total } = calculateTotals();
  const hasItems = subtotal > 0;

  elements.subtotalRow.hidden = !hasItems;
  elements.deliveryRow.hidden = !hasItems;
  elements.totalRow.hidden = !hasItems;
  elements.subtotal.textContent = formatPrice(subtotal);
  elements.delivery.textContent = delivery === 0 ? "Free" : formatPrice(delivery);
  elements.discount.textContent = `-${Number.isInteger(discount) ? discount : discount.toFixed(2)}$`;
  elements.total.textContent = formatPrice(total);
}

function renderCafeStatus() {
  const hour = new Date().getHours();
  const isOpen = hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  elements.cafeStatus.textContent = isOpen ? "Open now" : "Closed";
  elements.cafeStatus.className = `status ${isOpen ? "status--open" : "status--closed"}`;
}

function changeQuantity(productId, delta) {
  state.quantities[productId] = Math.max(0, state.quantities[productId] + delta);
  renderOrder();
}

let toastTimer;
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("is-visible"), 2800);
}

function openDialog({ title, placeholder, hint, value = "", onConfirm }) {
  elements.dialogTitle.textContent = title;
  elements.dialogInput.placeholder = placeholder;
  elements.dialogInput.value = value;
  elements.dialogHint.textContent = hint;

  elements.dialog.onclose = () => {
    if (elements.dialog.returnValue === "confirm") {
      onConfirm(elements.dialogInput.value.trim());
    }
  };

  elements.dialog.returnValue = "";
  elements.dialog.showModal();
  elements.dialogInput.focus();
}

function setUserName(name) {
  elements.userName.textContent = name || "Guest";
  try {
    if (name) localStorage.setItem("pixelCafeName", name);
    else localStorage.removeItem("pixelCafeName");
  } catch {
    // Storage can be unavailable in private mode; the name just won't persist.
  }
}

function loadUserName() {
  try {
    setUserName(localStorage.getItem("pixelCafeName") || "");
  } catch {
    setUserName("");
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;
  changeQuantity(id, action === "add" ? 1 : -1);
});

$("#setNameBtn").addEventListener("click", () => {
  openDialog({
    title: "What's your name?",
    placeholder: "Your name",
    hint: "We'll use it to greet you.",
    value: elements.userName.textContent === "Guest" ? "" : elements.userName.textContent,
    onConfirm: setUserName,
  });
});

$("#promoBtn").addEventListener("click", () => {
  openDialog({
    title: "Apply promo code",
    placeholder: "e.g. PIXEL10",
    hint: "Try PIXEL10 or WELCOME5",
    onConfirm: (code) => {
      const promo = PROMO_CODES[code.toUpperCase()];
      if (!promo) {
        showToast("Invalid promo code");
        return;
      }
      state.promo = promo;
      renderOrder();
      showToast(`Promo ${code.toUpperCase()} applied!`);
    },
  });
});

$("#checkoutBtn").addEventListener("click", () => {
  const { total, subtotal } = calculateTotals();
  if (subtotal === 0) {
    showToast("Your order is empty. Add something first!");
    return;
  }

  showToast(`Thanks ${elements.userName.textContent}! Your order of ${formatPrice(total)} is on its way.`);
  Object.keys(state.quantities).forEach((id) => (state.quantities[id] = 0));
  state.promo = null;
  renderOrder();
});

$("#year").textContent = new Date().getFullYear();

renderMenu();
renderOrder();
renderCafeStatus();
loadUserName();
