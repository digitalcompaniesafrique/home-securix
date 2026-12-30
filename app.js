const CATEGORY_LABELS = {
  SECURITE_ELECTRONIQUE: 'Sécurité électronique',
  RESEAU_TELEPHONIQUE: 'Réseau téléphonique',
  GPS_TRACKER: 'GPS tracker'
};
const SUBCATEGORY_LABELS = { CAMERA: 'Caméra', CONTROLE_ACCES: 'Contrôle d’accès' };
const phoneDigits = value => String(value || '').replace(/\D/g, '');
const demoProducts = [
  { id: 101, name: 'Caméra IP dôme', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Un modèle de caméra à envisager pour observer une entrée, une pièce ou un espace d’accueil. Le positionnement et la compatibilité sont à confirmer selon le site.', image: 'https://www.deliled.com/2684-thickbox_default/camera-dome.jpg', featured: true, sample: true },
  { id: 102, name: 'Kit de contrôle d’accès', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Un exemple de terminal et d’accessoires pour organiser l’accès à un bureau ou un commerce. La composition du kit dépend du nombre d’accès à gérer.', image: 'https://portal.equiredes.com/web/image/product.image/655/image_1024/DS-K1T344MBFWX-E1.webp?unique=3345832', sample: true },
  { id: 103, name: 'Téléphone IP de bureau', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Un téléphone de bureau pour les besoins de communication d’un poste ou d’une équipe. Vérifiez le raccordement et la compatibilité avec votre réseau.', image: 'https://www.firstshop.co.za/cdn/shop/files/1301214-other-accessories-45814200467620.png?v=1723072786', featured: true, sample: true },
  { id: 104, name: 'Traceur GPS pour véhicule', categoryCode: 'GPS_TRACKER', description: 'Un équipement de géolocalisation présenté pour le suivi d’un véhicule et de ses trajets. Le modèle et son usage sont à confirmer selon votre besoin.', image: 'assets/gps-tracker-vehicle-catalogue.webp', featured: true, sample: true },
  { id: 105, name: 'Caméra bullet extérieure', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Un exemple de caméra pour surveiller les abords et accès extérieurs d’un bâtiment. L’emplacement et les conditions d’installation sont à étudier.', image: 'https://images.unsplash.com/photo-1639242689301-1d51c12f595d?auto=format&fit=crop&w=900&q=80', sample: true },
  { id: 106, name: 'Enregistreur vidéo réseau', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Un équipement destiné à centraliser les flux d’un dispositif de vidéosurveillance. Le nombre de caméras compatibles dépend du modèle retenu.', image: 'assets/enregistreur-video-reseau.webp', sample: true },
  { id: 107, name: 'Lecteur biométrique', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Un exemple de lecteur d’accès avec identification par badge ou empreinte selon la référence. Le mode de gestion est à préciser avec votre projet.', image: 'https://royalcitizens.co/assets/Access-Control-System-scaled.png', sample: true },
  { id: 108, name: 'Serrure électromagnétique', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Un accessoire pouvant compléter un dispositif de contrôle d’accès. La porte et le terminal doivent être compatibles avec la serrure choisie.', image: 'https://portal.equiredes.com/web/image/product.image/655/image_1024/DS-K1T344MBFWX-E1.webp?unique=3345832', sample: true },
  { id: 109, name: 'Standard téléphonique IP', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Une solution à étudier pour organiser les appels entre plusieurs postes. Les fonctions et le nombre de lignes varient selon la configuration.', image: 'https://cdn.prod.website-files.com/61bf67a8c69c24f743662f96/659ea62f096a248e641c5c74_63f8e9e6e37e4fb2aff1c9e4_VOIP%2520phone.jpeg', sample: true },
  { id: 110, name: 'Switch PoE réseau', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Un commutateur pour relier des équipements au réseau. Vérifiez le nombre de connexions et les besoins d’alimentation avant de choisir.', image: 'assets/switch-poe.webp', sample: true },
  { id: 111, name: 'Routeur professionnel', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Un exemple de routeur pour organiser la connexion des appareils d’une activité. Le choix dépend de votre installation et du nombre d’utilisateurs.', image: 'assets/router-professionnel-catalogue.webp', sample: true },
  { id: 112, name: 'Traceur GPS compact', categoryCode: 'GPS_TRACKER', description: 'Un format de traceur à envisager pour un véhicule ou un équipement mobile. L’alimentation et les conditions d’utilisation sont à vérifier selon la référence.', image: 'https://cdn.prod.website-files.com/64fb705e4112db5a746cda56/691896baa5b1e8f2caf4e377_v2-12z2b7-nd7mn.jpeg', sample: true },
  { id: 113, name: 'Suivi GPS de flotte', categoryCode: 'GPS_TRACKER', description: 'Un exemple de suivi de plusieurs véhicules depuis une interface de navigation. Les fonctions disponibles dépendent du matériel et du service associés.', image: 'https://images.unsplash.com/photo-1694813646391-4c505039c2ee?auto=format&fit=crop&w=900&q=80', sample: true }
];
function loadProducts() {
  try {
    const stored = JSON.parse(localStorage.getItem('home-security-products') || 'null');
    if (Array.isArray(stored)) return stored.map(({ price, oldPrice, discountPercent, ...product }) => { const localImage = ({ 104: 'assets/gps-tracker-vehicle-catalogue.webp', 106: 'assets/enregistreur-video-reseau.webp', 110: 'assets/switch-poe.webp', 111: 'assets/router-professionnel-catalogue.webp' })[Number(product.id)]; return { ...product, image: localImage || product.image }; });
  } catch (_) {}
  return JSON.parse(JSON.stringify(demoProducts));
}
let products = loadProducts();
let selectedCategory = '';
let selectedSubcategory = '';
let cart = JSON.parse(localStorage.getItem('nova-cart') || '[]');
let contactNumber = '070388982';
let toastTimer;

const grid = document.getElementById('productGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const productImageDialog = document.getElementById('productImageDialog');
const productImagePreview = document.getElementById('productImagePreview');
const productImageCaption = document.getElementById('productImageCaption');
const closeProductImage = document.getElementById('closeProductImage');
let imageTriggerToRestore = null;

if (grid && productImageDialog) {
  grid.addEventListener('click', event => {
    const trigger = event.target.closest('.product-image-trigger');
    if (!trigger) return;
    const image = trigger.querySelector('img');
    if (!image || !image.src) return;
    imageTriggerToRestore = trigger;
    productImagePreview.src = image.currentSrc || image.src;
    productImagePreview.alt = image.alt;
    productImageCaption.textContent = trigger.closest('.product-card')?.querySelector('h3')?.textContent || image.alt;
    productImageDialog.showModal();
  });
  closeProductImage?.addEventListener('click', () => productImageDialog.close());
  productImageDialog.addEventListener('click', event => {
    if (event.target === productImageDialog) productImageDialog.close();
  });
  productImageDialog.addEventListener('close', () => imageTriggerToRestore?.focus());
}

function whatsappLink(message) {
  const number = phoneDigits(contactNumber);
  const international = number.startsWith('225') ? number : `225${number}`;
  return `https://wa.me/${international}?text=${encodeURIComponent(message)}`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function productCategoryName(product) {
  const category = product.categoryCode || product.category;
  const subcategory = product.subcategoryCode || product.subcategory;
  return `${CATEGORY_LABELS[category] || category}${SUBCATEGORY_LABELS[subcategory] ? ` · ${SUBCATEGORY_LABELS[subcategory]}` : ''}`;
}

function iconFor(category) {
  if (category === 'GPS_TRACKER') return '<svg viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></svg>';
  if (category === 'RESEAU_TELEPHONIQUE') return '<svg viewBox="0 0 24 24"><path d="M5 8h14v11H5zM8 5v3m8-3v3M8 12h2m4 0h2m-8 3h2m4 0h2"/></svg>';
  if (category === 'CONTROLE_ACCES') return '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h1m3 0h1m-5 3h1m3 0h1m-5 3h1m3 0h1"/></svg>';
  return '<svg viewBox="0 0 24 24"><path d="M3 9h3l2-3h7l2 3h4v9H3z"/><circle cx="12" cy="13" r="3.5"/></svg>';
}

function cardMarkup(product) {
  const displayCategory = product.categoryCode === 'SECURITE_ELECTRONIQUE' && product.subcategoryCode === 'CONTROLE_ACCES' ? 'CONTROLE_ACCES' : product.categoryCode;
  const imageClass = product.image === 'assets/switch-poe.webp' ? ' image-wide-product' : '';
  const image = product.image ? '<button class="product-image-trigger' + imageClass + '" type="button" aria-label="Voir l’image complète de ' + escapeHtml(product.name) + '"><img src="' + escapeHtml(product.image) + '" data-product-id="' + escapeHtml(product.id) + '" data-category="' + escapeHtml(displayCategory) + '" alt="' + escapeHtml(product.name) + '" loading="lazy"><span class="image-zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6m-3-3v6"/></svg>Voir en grand</span></button>' : '<span class="product-placeholder ' + escapeHtml(displayCategory) + '">' + iconFor(displayCategory) + '</span>';
  const badge = product.featured ? '<span class="product-badge">Sélection</span>' : '';
  return '<article class="product-card" data-product-id="' + escapeHtml(product.id) + '"><div class="product-photo">' + image + badge + '</div><div class="product-body"><span class="product-category">' + escapeHtml(productCategoryName(product)) + '</span><h3>' + escapeHtml(product.name) + '</h3><p class="product-description">' + escapeHtml(product.description || 'Contactez-nous pour en savoir plus sur ce produit.') + '</p><div class="product-price-row"><span class="product-price missing">Se renseigner</span><button class="add-cart" data-add="' + product.id + '" aria-label="Ajouter ' + escapeHtml(product.name) + ' à mes demandes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg><span>Ajouter à mes demandes</span></button></div></div></article>';
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function updateCounts() {
  const count = document.getElementById('catalogCount');
  if (count) count.textContent = products.length ? products.length + ' produits au catalogue' : 'Catalogue en préparation';
}

const promoTrack = document.getElementById('promoTrack');
const promoDots = document.getElementById('promoDots');
let promoIndex = 0;
let promoTimer = null;
let promoPaused = false;

function productBoutiqueHref(product) {
  const params = new URLSearchParams();
  const category = product.categoryCode || product.category;
  const subcategory = product.subcategoryCode || product.subcategory;
  if (category) params.set('category', category);
  if (subcategory) params.set('subcategory', subcategory);
  const query = params.toString();
  return `boutique.html${query ? `?${query}` : ''}`;
}

function renderPromotions() {
  if (!promoTrack || !promoDots) return;
  const promos = products.filter(product => product.featured).slice(0, 5);
  promoTrack.innerHTML = promos.map((product, index) => {
    const boutiqueUrl = escapeHtml(productBoutiqueHref(product));
    return '<article class="promo-slide" aria-hidden="' + (index !== 0) + '"><div class="promo-image"><img src="' + escapeHtml(product.image || '') + '" alt="' + escapeHtml(product.name) + '" loading="lazy"><span class="promo-discount">À LA UNE</span></div><div class="promo-copy"><span class="promo-eyebrow">SÉLECTION HOME SECURITY</span><h3>' + escapeHtml(product.name) + '</h3><p>' + escapeHtml(product.description) + '</p><a class="button button-red promo-add" href="' + boutiqueUrl + '">Voir dans la Boutique <span>→</span></a></div></article>';
  }).join('');
  promoDots.innerHTML = promos.map((_, index) =>
    '<button type="button" class="promo-dot' + (index === 0 ? ' active' : '') + '" data-promo-index="' + index + '" aria-label="Afficher l’offre ' + (index + 1) + '" aria-current="' + (index === 0) + '"></button>'
  ).join('');
  promoDots.querySelectorAll('[data-promo-index]').forEach(button => button.addEventListener('click', () => { setPromoSlide(Number(button.dataset.promoIndex)); restartPromoTimer(); }));
  setPromoSlide(0);
  startPromoTimer();
}

function setPromoSlide(index) {
  if (!promoTrack || !promoDots) return;
  const slides = [...promoTrack.querySelectorAll('.promo-slide')];
  if (!slides.length) return;
  promoIndex = (index + slides.length) % slides.length;
  promoTrack.style.transform = 'translateX(-' + (promoIndex * 100) + '%)';
  slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== promoIndex)));
  promoDots.querySelectorAll('.promo-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === promoIndex);
    dot.setAttribute('aria-current', String(i === promoIndex));
  });
}

function startPromoTimer() {
  clearInterval(promoTimer);
  if (!promoPaused && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    promoTimer = setInterval(() => setPromoSlide(promoIndex + 1), 5500);
  }
}
function restartPromoTimer() { startPromoTimer(); }

function renderProducts() {
  if (!grid || !emptyState || !searchInput) return;
  const query = searchInput.value.trim().toLocaleLowerCase('fr');
  let shown = products.filter(product => {
    const category = product.categoryCode || product.category;
    return (!selectedCategory || category === selectedCategory)
      && (!selectedSubcategory || product.subcategoryCode === selectedSubcategory)
      && (!query || `${product.name} ${product.description || ''} ${productCategoryName(product)}`.toLocaleLowerCase('fr').includes(query));
  });

  grid.innerHTML = shown.map(cardMarkup).join('');
  grid.hidden = shown.length === 0;
  emptyState.hidden = shown.length !== 0;
  document.getElementById('resultLabel').textContent = `${shown.length} équipement${shown.length > 1 ? 's' : ''}`;
  if (!products.length) {
    document.getElementById('resultLabel').textContent = 'Aucun équipement pour le moment';
    emptyState.querySelector('.empty-kicker').textContent = 'ON PRÉPARE LE CATALOGUE';
    emptyState.querySelector('h3').textContent = 'Nos équipements arrivent bientôt';
    emptyState.querySelector('p').textContent = 'Les nouveaux produits seront affichés ici. Vous pouvez déjà nous écrire pour parler de votre projet ou demander un conseil.';
  } else if (!shown.length) {
    emptyState.querySelector('.empty-kicker').textContent = 'AUCUN RÉSULTAT';
    emptyState.querySelector('h3').textContent = 'Aucun équipement trouvé';
    emptyState.querySelector('p').textContent = 'Essaie avec un autre mot ou affiche toutes les catégories pour voir les produits disponibles.';
  }
  grid.querySelectorAll('[data-add]').forEach(button => button.addEventListener('click', () => addToCart(Number(button.dataset.add))));
  grid.querySelectorAll('.product-photo img').forEach(image => image.addEventListener('error', () => { const placeholder = document.createElement('span'); placeholder.className = 'product-placeholder ' + image.dataset.category; placeholder.innerHTML = iconFor(image.dataset.category); (image.closest('.product-image-trigger') || image).replaceWith(placeholder); }));
}

function applyFilter(category = '', subcategory = '') {
  selectedCategory = category;
  selectedSubcategory = subcategory;
  document.querySelectorAll('.filter-link').forEach(button => { const selected = !subcategory && button.dataset.category === category; button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected)); });
  document.querySelectorAll('.sub-filter').forEach(button => { const selected = button.dataset.subcategory === subcategory; button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected)); });
  renderProducts();
  if (window.innerWidth < 681 && category) document.getElementById('boutique').scrollIntoView({ behavior: 'smooth' });
}

function saveCart() {
  localStorage.setItem('nova-cart', JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const product = products.find(item => Number(item.id) === id);
  if (!product) return;
  const existing = cart.find(item => Number(item.id) === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart();
  showToast(`${product.name} ajouté à mes demandes`);
}

function cartProducts() {
  return cart.map(item => {
    const product = products.find(candidate => Number(candidate.id) === Number(item.id));
    return product ? { ...product, quantity: item.quantity } : null;
  }).filter(Boolean);
}

function updateCheckoutLink() {
  const items = cartProducts();
  const message = items.length
    ? `Bonjour, je souhaite obtenir des informations pour :\n${items.map(p => `• ${p.name} (quantité : ${p.quantity})`).join('\n')}`
    : 'Bonjour, je souhaite obtenir des informations sur vos équipements.';
  const link = document.getElementById('checkoutWhatsapp');
  link.href = whatsappLink(message);
  link.setAttribute('aria-disabled', items.length ? 'false' : 'true');
}

function renderCart() {
  const holder = document.getElementById('cartItems');
  if (!holder) return;
  const items = cartProducts();
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cartCount').textContent = totalQuantity;
  document.getElementById('drawerCount').textContent = totalQuantity;
  if (!items.length) {
    const emptyMessage = 'Votre liste de demandes est vide.';
    holder.innerHTML = `<div class="cart-empty">${emptyMessage}<br>Ajoutez les équipements qui vous intéressent.</div>`;
  }
  else holder.innerHTML = items.map(item => `<div class="cart-line"><span class="cart-thumb">${item.image ? `<img src="${escapeHtml(item.image)}" alt="">` : iconFor(item.categoryCode)}</span><span class="cart-line-info"><b>${escapeHtml(item.name)}</b><small>Se renseigner</small><span class="quantity"><button data-quantity="${item.id}" data-change="-1" aria-label="Diminuer">−</button><span>${item.quantity}</span><button data-quantity="${item.id}" data-change="1" aria-label="Augmenter">+</button></span></span><button class="remove-line" data-remove="${item.id}" aria-label="Supprimer">×</button></div>`).join('');
  holder.querySelectorAll('[data-quantity]').forEach(button => button.addEventListener('click', () => {
    const item = cart.find(row => Number(row.id) === Number(button.dataset.quantity));
    if (!item) return;
    item.quantity += Number(button.dataset.change);
    if (item.quantity < 1) cart = cart.filter(row => Number(row.id) !== Number(item.id));
    saveCart();
  }));
  holder.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => {
    cart = cart.filter(row => Number(row.id) !== Number(button.dataset.remove)); saveCart();
  }));
  updateCheckoutLink();
}

function setCartOpen(open) {
  const drawer = document.getElementById('cartDrawer');
  document.getElementById('cartOverlay').hidden = !open;
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}

async function loadStore() {
  contactNumber = '070388982';
  products = [...products];
  const phone = document.getElementById('topPhone');
  if (phone) phone.textContent = contactNumber;
  const contactPhone = document.getElementById('contactPhone');
  if (contactPhone) contactPhone.textContent = contactNumber;
  const contactCall = document.getElementById('contactCall');
  if (contactCall) contactCall.href = `tel:${phoneDigits(contactNumber)}`;
  const defaultMessage = 'Bonjour, je souhaite obtenir des informations sur vos solutions.';
  ['navWhatsapp', 'emptyWhatsapp', 'contactWhatsapp'].forEach(id => { const link = document.getElementById(id); if (link) link.href = whatsappLink(defaultMessage); });
  const params = new URLSearchParams(window.location.search);
  if (searchInput && params.has('search')) searchInput.value = params.get('search') || '';
  if (params.has('category')) selectedCategory = params.get('category') || '';
  if (params.has('subcategory')) selectedSubcategory = params.get('subcategory') || '';
  updateCounts();
  if (grid && (params.has('category') || params.has('subcategory'))) applyFilter(selectedCategory, selectedSubcategory);
  else renderProducts();
  renderCart();
  renderPromotions();
}

document.querySelectorAll('.filter-link').forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.category || '')));
document.querySelectorAll('.sub-filter').forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.category, button.dataset.subcategory)));
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  applyFilter(button.dataset.filter);
  const boutique = document.getElementById('boutique');
  if (boutique) boutique.scrollIntoView({ behavior: 'smooth' });
}));
const promoPrevious = document.getElementById('promoPrevious');
if (promoPrevious) promoPrevious.addEventListener('click', () => { setPromoSlide(promoIndex - 1); restartPromoTimer(); });
const promoNext = document.getElementById('promoNext');
if (promoNext) promoNext.addEventListener('click', () => { setPromoSlide(promoIndex + 1); restartPromoTimer(); });
const promoPause = document.getElementById('promoPause');
if (promoPause) promoPause.addEventListener('click', event => { promoPaused = !promoPaused; event.currentTarget.setAttribute('aria-pressed', String(promoPaused)); event.currentTarget.textContent = promoPaused ? 'Reprendre' : 'Pause'; startPromoTimer(); });
const searchForm = document.getElementById('searchForm');
if (searchForm) searchForm.addEventListener('submit', event => {
  event.preventDefault();
  const query = searchInput ? searchInput.value.trim() : '';
  if (!grid) { window.location.href = `boutique.html${query ? `?search=${encodeURIComponent(query)}` : ''}`; return; }
  renderProducts();
});
if (searchInput) searchInput.addEventListener('input', renderProducts);
const cartTrigger = document.getElementById('cartTrigger');
if (cartTrigger) cartTrigger.addEventListener('click', () => setCartOpen(true));
const closeCart = document.getElementById('closeCart');
if (closeCart) closeCart.addEventListener('click', () => setCartOpen(false));
const cartOverlay = document.getElementById('cartOverlay');
if (cartOverlay) cartOverlay.addEventListener('click', () => setCartOpen(false));
document.getElementById('year').textContent = new Date().getFullYear();
loadStore();
