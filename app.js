const CATEGORY_LABELS = {
  SECURITE_ELECTRONIQUE: 'Sécurité électronique',
  RESEAU_TELEPHONIQUE: 'Réseau téléphonique',
  GPS_TRACKER: 'GPS tracker'
};
const SUBCATEGORY_LABELS = { CAMERA: 'Caméra', CONTROLE_ACCES: 'Contrôle d’accès' };
const phoneDigits = value => String(value || '').replace(/\D/g, '');
const demoProducts = [
  { id: 101, name: 'Caméra IP dôme', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Caméra de surveillance pour les entrées et les espaces intérieurs.', image: 'https://www.deliled.com/2684-thickbox_default/camera-dome.jpg', price: 52000, oldPrice: 65000, discountPercent: 20, featured: true, sample: true },
  { id: 102, name: 'Kit de contrôle d’accès', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Lecteur et accessoires pour gérer les accès à un bureau ou un commerce.', image: 'https://portal.equiredes.com/web/image/product.image/655/image_1024/DS-K1T344MBFWX-E1.webp?unique=3345832', price: null, sample: true },
  { id: 103, name: 'Téléphone IP de bureau', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Téléphonie IP pour équiper un poste de travail ou une petite équipe.', image: 'https://www.firstshop.co.za/cdn/shop/files/1301214-other-accessories-45814200467620.png?v=1723072786', price: 69000, oldPrice: 85000, discountPercent: 19, featured: true, sample: true },
  { id: 104, name: 'Traceur GPS pour véhicule', categoryCode: 'GPS_TRACKER', description: 'Solution de géolocalisation pour le suivi des véhicules et des trajets.', image: 'https://www.protrack365gps.com/upload/343/20200114152712379535.jpg', price: 36000, oldPrice: 45000, discountPercent: 20, featured: true, sample: true },
  { id: 105, name: 'Caméra bullet extérieure', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Un exemple de caméra extérieure pour surveiller les abords d’un bâtiment.', image: 'https://images.unsplash.com/photo-1639242689301-1d51c12f595d?auto=format&fit=crop&w=900&q=80', price: null, sample: true },
  { id: 106, name: 'Enregistreur vidéo réseau', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Enregistrement et consultation des flux de vidéosurveillance.', image: 'https://www.deliled.com/2684-thickbox_default/camera-dome.jpg', price: null, sample: true },
  { id: 107, name: 'Lecteur biométrique', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Exemple de lecteur à empreinte ou badge pour contrôler une entrée.', image: 'https://royalcitizens.co/assets/Access-Control-System-scaled.png', price: null, sample: true },
  { id: 108, name: 'Serrure électromagnétique', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Équipement complémentaire pour un système de contrôle d’accès.', image: 'https://portal.equiredes.com/web/image/product.image/655/image_1024/DS-K1T344MBFWX-E1.webp?unique=3345832', price: null, sample: true },
  { id: 109, name: 'Standard téléphonique IP', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Exemple de solution pour répartir les appels au sein d’une petite équipe.', image: 'https://cdn.prod.website-files.com/61bf67a8c69c24f743662f96/659ea62f096a248e641c5c74_63f8e9e6e37e4fb2aff1c9e4_VOIP%2520phone.jpeg', price: null, sample: true },
  { id: 110, name: 'Switch PoE réseau', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Commutateur réseau pour relier différents équipements compatibles.', image: 'https://images.unsplash.com/photo-1698668975271-2ba9a323be6b?auto=format&fit=crop&w=900&q=80', price: null, sample: true },
  { id: 111, name: 'Routeur professionnel', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Exemple de routeur pour organiser une connexion réseau professionnelle.', image: 'https://images.unsplash.com/photo-1698668975271-2ba9a323be6b?auto=format&fit=crop&w=900&q=80', price: null, sample: true },
  { id: 112, name: 'Traceur GPS compact', categoryCode: 'GPS_TRACKER', description: 'Un traceur compact à envisager pour le suivi d’un véhicule ou d’un équipement.', image: 'https://cdn.prod.website-files.com/64fb705e4112db5a746cda56/691896baa5b1e8f2caf4e377_v2-12z2b7-nd7mn.jpeg', price: null, sample: true },
  { id: 113, name: 'Suivi GPS de flotte', categoryCode: 'GPS_TRACKER', description: 'Exemple de suivi de position de véhicules sur une interface de navigation.', image: 'https://images.unsplash.com/photo-1694813646391-4c505039c2ee?auto=format&fit=crop&w=900&q=80', price: null, sample: true }
];
function loadProducts() {
  try {
    const stored = JSON.parse(localStorage.getItem('home-security-products') || 'null');
    if (Array.isArray(stored)) return stored;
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
const sortSelect = document.getElementById('sortSelect');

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

function formatPrice(value) {
  if (value === null || value === undefined || value === '') return null;
  return `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Number(value))} F CFA`;
}

function iconFor(category) {
  if (category === 'GPS_TRACKER') return '<svg viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></svg>';
  if (category === 'RESEAU_TELEPHONIQUE') return '<svg viewBox="0 0 24 24"><path d="M5 8h14v11H5zM8 5v3m8-3v3M8 12h2m4 0h2m-8 3h2m4 0h2"/></svg>';
  if (category === 'CONTROLE_ACCES') return '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h1m3 0h1m-5 3h1m3 0h1m-5 3h1m3 0h1"/></svg>';
  return '<svg viewBox="0 0 24 24"><path d="M3 9h3l2-3h7l2 3h4v9H3z"/><circle cx="12" cy="13" r="3.5"/></svg>';
}

function cardMarkup(product) {
  const price = formatPrice(product.price);
  const oldPrice = formatPrice(product.oldPrice);
  const displayCategory = product.categoryCode === 'SECURITE_ELECTRONIQUE' && product.subcategoryCode === 'CONTROLE_ACCES' ? 'CONTROLE_ACCES' : product.categoryCode;
  const image = product.image ? '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" loading="lazy">' : '<span class="product-placeholder ' + escapeHtml(displayCategory) + '">' + iconFor(displayCategory) + '</span>';
  const badge = product.discountPercent ? '<span class="product-badge discount-badge">-' + product.discountPercent + '%</span>' : product.featured ? '<span class="product-badge">Sélection</span>' : '';
  const oldPriceMarkup = oldPrice ? '<del>' + oldPrice + '</del>' : '';
  return '<article class="product-card"><div class="product-photo">' + image + badge + '</div><div class="product-body"><span class="product-category">' + escapeHtml(productCategoryName(product)) + '</span><h3>' + escapeHtml(product.name) + '</h3><p class="product-description">' + escapeHtml(product.description || 'Contactez-nous pour en savoir plus sur ce produit.') + '</p><div class="product-price-row"><span class="product-price-group">' + oldPriceMarkup + '<span class="product-price ' + (price ? '' : 'missing') + '">' + (price || 'Prix sur demande') + '</span></span><button class="add-cart" data-add="' + product.id + '" aria-label="Ajouter ' + escapeHtml(product.name) + ' au panier"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg></button></div></div></article>';
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function updateCounts() {
  document.getElementById('catalogCount').textContent = products.length
    ? products.length + ' produits au catalogue'
    : 'Catalogue en préparation';
}

const promoTrack = document.getElementById('promoTrack');
const promoDots = document.getElementById('promoDots');
let promoIndex = 0;
let promoTimer = null;
let promoPaused = false;

function renderPromotions() {
  const promos = products.filter(product => product.featured).slice(0, 5);
  promoTrack.innerHTML = promos.map((product, index) =>
    '<article class="promo-slide" aria-hidden="' + (index !== 0) + '"><div class="promo-image"><img src="' + escapeHtml(product.image || '') + '" alt="' + escapeHtml(product.name) + '" loading="lazy"><span class="promo-discount">' + (product.discountPercent ? '-' + product.discountPercent + '%' : 'À LA UNE') + '</span></div><div class="promo-copy"><span class="promo-eyebrow">' + (product.discountPercent ? 'OFFRE · SÉLECTION HOME SECURITY' : 'SÉLECTION HOME SECURITY') + '</span><h3>' + escapeHtml(product.name) + '</h3><p>' + escapeHtml(product.description) + '</p><div class="promo-prices">' + (product.discountPercent ? '<del>' + formatPrice(product.oldPrice) + '</del>' : '') + '<strong>' + (formatPrice(product.price) || 'Prix sur demande') + '</strong></div><button class="button button-red promo-add" data-add="' + product.id + '" type="button">Ajouter au panier <span>→</span></button></div></article>'
  ).join('');
  promoDots.innerHTML = promos.map((_, index) =>
    '<button type="button" class="promo-dot' + (index === 0 ? ' active' : '') + '" data-promo-index="' + index + '" aria-label="Afficher l’offre ' + (index + 1) + '" aria-current="' + (index === 0) + '"></button>'
  ).join('');
  promoTrack.querySelectorAll('[data-add]').forEach(button => button.addEventListener('click', () => addToCart(Number(button.dataset.add))));
  promoDots.querySelectorAll('[data-promo-index]').forEach(button => button.addEventListener('click', () => { setPromoSlide(Number(button.dataset.promoIndex)); restartPromoTimer(); }));
  setPromoSlide(0);
  startPromoTimer();
}

function setPromoSlide(index) {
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
  const query = searchInput.value.trim().toLocaleLowerCase('fr');
  let shown = products.filter(product => {
    const category = product.categoryCode || product.category;
    return (!selectedCategory || category === selectedCategory)
      && (!selectedSubcategory || product.subcategoryCode === selectedSubcategory)
      && (!query || `${product.name} ${product.description || ''} ${productCategoryName(product)}`.toLocaleLowerCase('fr').includes(query));
  });
  if (sortSelect.value === 'price-asc') shown.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sortSelect.value === 'price-desc') shown.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));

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
  showToast(`${product.name} ajouté au panier`);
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
    ? `Bonjour, je souhaite obtenir des informations pour :\n${items.map(p => `• ${p.name} (quantité : ${p.quantity})${formatPrice(p.price) ? ` — ${formatPrice(p.price)}` : ''}`).join('\n')}`
    : 'Bonjour, je souhaite obtenir des informations sur vos équipements.';
  const link = document.getElementById('checkoutWhatsapp');
  link.href = whatsappLink(message);
  link.setAttribute('aria-disabled', items.length ? 'false' : 'true');
}

function renderCart() {
  const items = cartProducts();
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cartCount').textContent = totalQuantity;
  document.getElementById('drawerCount').textContent = totalQuantity;
  const holder = document.getElementById('cartItems');
  if (!items.length) holder.innerHTML = '<div class="cart-empty">Votre panier est vide.<br>Ajoutez les équipements qui vous intéressent.</div>';
  else holder.innerHTML = items.map(item => `<div class="cart-line"><span class="cart-thumb">${item.image ? `<img src="${escapeHtml(item.image)}" alt="">` : iconFor(item.categoryCode)}</span><span class="cart-line-info"><b>${escapeHtml(item.name)}</b><small>${formatPrice(item.price) || 'Prix sur demande'}</small><span class="quantity"><button data-quantity="${item.id}" data-change="-1" aria-label="Diminuer">−</button><span>${item.quantity}</span><button data-quantity="${item.id}" data-change="1" aria-label="Augmenter">+</button></span></span><button class="remove-line" data-remove="${item.id}" aria-label="Supprimer">×</button></div>`).join('');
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

function persistProducts() {
  try {
    localStorage.setItem('home-security-products', JSON.stringify(products));
  } catch (_) {
    showToast('Espace de stockage navigateur insuffisant. Essaie une image plus légère.');
    return false;
  }
  updateCounts();
  renderProducts();
  renderPromotions();
  renderCart();
  renderAdminProducts();
  return true;
}

function updateAdminCategory() {
  const security = document.getElementById('adminCategory').value === 'SECURITE_ELECTRONIQUE';
  document.getElementById('adminSubcategoryWrap').hidden = !security;
  document.getElementById('adminSubcategory').required = security;
}

function renderAdminProducts() {
  const holder = document.getElementById('adminProductList');
  document.getElementById('adminProductCount').textContent = products.length;
  holder.innerHTML = products.map(product => {
    const price = product.discountPercent
      ? (formatPrice(product.price) || 'Prix sur demande') + ' · -' + product.discountPercent + '%'
      : formatPrice(product.price) || 'Prix sur demande';
    const image = product.image
      ? '<img src="' + escapeHtml(product.image) + '" alt="" loading="lazy">'
      : '<span class="admin-thumb-placeholder">HS</span>';
    return '<article class="admin-product-row"><span class="admin-thumb">' + image + '</span><span class="admin-product-info"><b>' + escapeHtml(product.name) + '</b><small>' + escapeHtml(productCategoryName(product)) + '</small><small>' + price + (product.featured ? ' · Mis en avant' : '') + '</small></span><span class="admin-row-actions"><button type="button" data-admin-edit="' + product.id + '">Modifier</button><button type="button" class="admin-delete" data-admin-delete="' + product.id + '">Supprimer</button></span></article>';
  }).join('');
  holder.querySelectorAll('[data-admin-edit]').forEach(button => button.addEventListener('click', () => editProduct(button.dataset.adminEdit)));
  holder.querySelectorAll('[data-admin-delete]').forEach(button => button.addEventListener('click', () => deleteProduct(button.dataset.adminDelete)));
}

function resetAdminForm() {
  document.getElementById('adminProductForm').reset();
  document.getElementById('adminProductId').value = '';
  document.getElementById('adminFormTitle').textContent = 'Ajouter un produit';
  document.getElementById('adminSubmit').textContent = 'Enregistrer le produit';
  document.getElementById('adminCancelEdit').hidden = true;
  updateAdminCategory();
}

function editProduct(id) {
  const product = products.find(item => String(item.id) === String(id));
  if (!product) return;
  document.getElementById('adminProductId').value = product.id;
  document.getElementById('adminName').value = product.name;
  document.getElementById('adminCategory').value = product.categoryCode;
  updateAdminCategory();
  document.getElementById('adminSubcategory').value = product.subcategoryCode || 'CAMERA';
  document.getElementById('adminDescription').value = product.description || '';
  document.getElementById('adminImageUrl').value = product.image && !product.image.startsWith('data:') ? product.image : '';
  document.getElementById('adminImageFile').value = '';
  document.getElementById('adminPrice').value = product.price ?? '';
  document.getElementById('adminOldPrice').value = product.oldPrice ?? '';
  document.getElementById('adminFeatured').checked = Boolean(product.featured);
  document.getElementById('adminFormTitle').textContent = 'Modifier le produit';
  document.getElementById('adminSubmit').textContent = 'Enregistrer les modifications';
  document.getElementById('adminCancelEdit').hidden = false;
  document.getElementById('adminName').focus();
}

function deleteProduct(id) {
  const product = products.find(item => String(item.id) === String(id));
  if (!product || !window.confirm('Supprimer « ' + product.name + ' » du catalogue ?')) return;
  products = products.filter(item => String(item.id) !== String(id));
  cart = cart.filter(item => String(item.id) !== String(id));
  localStorage.setItem('nova-cart', JSON.stringify(cart));
  persistProducts();
  showToast('Produit supprimé du catalogue');
}

function readProductImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Impossible de lire cette image.'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('Le fichier sélectionné n’est pas une image valide.'));
      image.onload = () => {
        const scale = Math.min(1, 1100 / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', .8));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleAdminSubmit(event) {
  event.preventDefault();
  const existingId = document.getElementById('adminProductId').value;
  const existing = products.find(item => String(item.id) === String(existingId));
  const priceValue = document.getElementById('adminPrice').value;
  const oldPriceValue = document.getElementById('adminOldPrice').value;
  const price = priceValue === '' ? null : Number(priceValue);
  const oldPrice = oldPriceValue === '' ? null : Number(oldPriceValue);
  if (oldPrice !== null && (price === null || oldPrice <= price)) {
    showToast('Pour une réduction, l’ancien prix doit dépasser le prix de vente.');
    return;
  }
  let imageUrl = document.getElementById('adminImageUrl').value.trim();
  const imageFile = document.getElementById('adminImageFile').files[0];
  if (imageFile) {
    try { imageUrl = await readProductImage(imageFile); }
    catch (error) { showToast(error.message); return; }
  } else if (!imageUrl && existing) {
    imageUrl = existing.image || '';
  }
  const categoryCode = document.getElementById('adminCategory').value;
  const product = {
    id: existing ? existing.id : Date.now(),
    name: document.getElementById('adminName').value.trim(),
    categoryCode,
    subcategoryCode: categoryCode === 'SECURITE_ELECTRONIQUE' ? document.getElementById('adminSubcategory').value : '',
    description: document.getElementById('adminDescription').value.trim(),
    image: imageUrl,
    price,
    oldPrice,
    discountPercent: oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0,
    featured: document.getElementById('adminFeatured').checked,
    sample: false
  };
  if (existing) products = products.map(item => String(item.id) === String(existing.id) ? product : item);
  else products.unshift(product);
  if (!persistProducts()) return;
  resetAdminForm();
  showToast(existing ? 'Produit modifié' : 'Produit ajouté au catalogue');
}

function openAdmin(event) {
  event.preventDefault();
  document.getElementById('adminOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
  renderAdminProducts();
  document.getElementById('adminName').focus();
}
function closeAdmin() {
  document.getElementById('adminOverlay').hidden = true;
  document.body.style.overflow = '';
}
document.getElementById('adminTrigger').addEventListener('click', openAdmin);
document.getElementById('adminFooterTrigger').addEventListener('click', openAdmin);
document.getElementById('closeAdmin').addEventListener('click', closeAdmin);
document.getElementById('adminOverlay').addEventListener('click', event => { if (event.target.id === 'adminOverlay') closeAdmin(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !document.getElementById('adminOverlay').hidden) closeAdmin(); });
document.getElementById('adminCategory').addEventListener('change', updateAdminCategory);
document.getElementById('adminProductForm').addEventListener('submit', handleAdminSubmit);
document.getElementById('adminCancelEdit').addEventListener('click', resetAdminForm);

async function loadStore() {
  contactNumber = '070388982';
  products = [...products];
  document.getElementById('topPhone').textContent = contactNumber;
  document.getElementById('contactPhone').textContent = contactNumber;
  document.getElementById('contactCall').href = `tel:${phoneDigits(contactNumber)}`;
  const defaultMessage = 'Bonjour, je souhaite obtenir des informations sur vos solutions.';
  ['navWhatsapp', 'emptyWhatsapp', 'contactWhatsapp'].forEach(id => document.getElementById(id).href = whatsappLink(defaultMessage));
  updateCounts();
  renderProducts();
  renderCart();
  renderPromotions();
  renderAdminProducts();
}

document.querySelectorAll('.filter-link').forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.category || '')));
document.querySelectorAll('.sub-filter').forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.category, button.dataset.subcategory)));
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  applyFilter(button.dataset.filter);
  document.getElementById('boutique').scrollIntoView({ behavior: 'smooth' });
}));
document.getElementById('promoPrevious').addEventListener('click', () => { setPromoSlide(promoIndex - 1); restartPromoTimer(); });
document.getElementById('promoNext').addEventListener('click', () => { setPromoSlide(promoIndex + 1); restartPromoTimer(); });
document.getElementById('promoPause').addEventListener('click', event => { promoPaused = !promoPaused; event.currentTarget.setAttribute('aria-pressed', String(promoPaused)); event.currentTarget.textContent = promoPaused ? 'Reprendre' : 'Pause'; startPromoTimer(); });
document.getElementById('searchForm').addEventListener('submit', event => { event.preventDefault(); renderProducts(); document.getElementById('boutique').scrollIntoView({ behavior: 'smooth' }); });
searchInput.addEventListener('input', renderProducts);
sortSelect.addEventListener('change', renderProducts);
document.getElementById('cartTrigger').addEventListener('click', () => setCartOpen(true));
document.getElementById('closeCart').addEventListener('click', () => setCartOpen(false));
document.getElementById('cartOverlay').addEventListener('click', () => setCartOpen(false));
document.getElementById('year').textContent = new Date().getFullYear();
loadStore();
