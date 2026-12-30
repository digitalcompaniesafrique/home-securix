const PRODUCTS = [
  { id: 101, name: 'Caméra IP dôme', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Caméra de surveillance pour les entrées et les espaces intérieurs.', image: 'https://www.deliled.com/2684-thickbox_default/camera-dome.jpg', featured: true },
  { id: 102, name: 'Kit de contrôle d’accès', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Lecteur et accessoires pour gérer les accès à un bureau ou un commerce.', image: 'https://portal.equiredes.com/web/image/product.image/655/image_1024/DS-K1T344MBFWX-E1.webp?unique=3345832', featured: true },
  { id: 103, name: 'Téléphone IP de bureau', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Téléphonie IP pour équiper un poste de travail ou une petite équipe.', image: 'https://www.firstshop.co.za/cdn/shop/files/1301214-other-accessories-45814200467620.png?v=1723072786', featured: true },
  { id: 104, name: 'Traceur GPS pour véhicule', categoryCode: 'GPS_TRACKER', description: 'Solution de géolocalisation pour le suivi des véhicules et des trajets.', image: 'https://www.protrack365gps.com/upload/343/20200114152712379535.jpg', featured: true },
  { id: 105, name: 'Caméra bullet extérieure', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Caméra extérieure pour surveiller les abords d’un bâtiment.', image: 'https://images.unsplash.com/photo-1639242689301-1d51c12f595d?auto=format&fit=crop&w=900&q=80' },
  { id: 106, name: 'Enregistreur vidéo réseau', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CAMERA', description: 'Équipement pour enregistrer et consulter les flux de vidéosurveillance.', image: 'https://www.deliled.com/2684-thickbox_default/camera-dome.jpg' },
  { id: 107, name: 'Lecteur biométrique', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Lecteur à empreinte ou badge pour contrôler une entrée.', image: 'https://royalcitizens.co/assets/Access-Control-System-scaled.png' },
  { id: 108, name: 'Serrure électromagnétique', categoryCode: 'SECURITE_ELECTRONIQUE', subcategoryCode: 'CONTROLE_ACCES', description: 'Équipement complémentaire pour un système de contrôle d’accès.', image: 'https://portal.equiredes.com/web/image/product.image/655/image_1024/DS-K1T344MBFWX-E1.webp?unique=3345832' },
  { id: 109, name: 'Standard téléphonique IP', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Solution pour répartir les appels au sein d’une petite équipe.', image: 'https://cdn.prod.website-files.com/61bf67a8c69c24f743662f96/659ea62f096a248e641c5c74_63f8e9e6e37e4fb2aff1c9e4_VOIP%2520phone.jpeg' },
  { id: 110, name: 'Switch PoE réseau', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Commutateur réseau pour relier différents équipements compatibles.', image: 'https://images.unsplash.com/photo-1698668975271-2ba9a323be6b?auto=format&fit=crop&w=900&q=80' },
  { id: 111, name: 'Routeur professionnel', categoryCode: 'RESEAU_TELEPHONIQUE', description: 'Routeur pour organiser une connexion réseau professionnelle.', image: 'https://images.unsplash.com/photo-1698668975271-2ba9a323be6b?auto=format&fit=crop&w=900&q=80' },
  { id: 112, name: 'Traceur GPS compact', categoryCode: 'GPS_TRACKER', description: 'Traceur compact pour le suivi d’un véhicule ou d’un équipement.', image: 'https://cdn.prod.website-files.com/64fb705e4112db5a746cda56/691896baa5b1e8f2caf4e377_v2-12z2b7-nd7mn.jpeg' },
  { id: 113, name: 'Suivi GPS de flotte', categoryCode: 'GPS_TRACKER', description: 'Suivi de position de véhicules sur une interface de navigation.', image: 'https://images.unsplash.com/photo-1694813646391-4c505039c2ee?auto=format&fit=crop&w=900&q=80' }
];

const CATEGORY_LABELS = {
  SECURITE_ELECTRONIQUE: 'Sécurité électronique',
  RESEAU_TELEPHONIQUE: 'Réseau téléphonique',
  GPS_TRACKER: 'GPS tracker'
};
const SUBCATEGORY_LABELS = { CAMERA: 'Caméras', CONTROLE_ACCES: 'Contrôle d’accès' };
const contactNumber = '070388982';
const whatsappNumber = '22570388982';

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function productCategory(product) {
  const category = CATEGORY_LABELS[product.categoryCode] || product.categoryCode;
  const subcategory = SUBCATEGORY_LABELS[product.subcategoryCode];
  return subcategory ? `${category} · ${subcategory}` : category;
}

function whatsappLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function productCard(product) {
  const message = `Bonjour, je souhaite obtenir des informations sur : ${product.name}.`;
  return `<article class="product-card">
    <div class="product-photo"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy"><span class="product-badge">${escapeHtml(productCategory(product))}</span></div>
    <div class="product-body"><span class="product-category">${escapeHtml(productCategory(product))}</span><h3>${escapeHtml(product.name)}</h3><p class="product-description">${escapeHtml(product.description)}</p><div class="product-actions"><span class="product-price missing">Modèle à confirmer</span><a class="button button-red product-info-link" href="${whatsappLink(message)}" target="_blank" rel="noreferrer">Demander un renseignement</a></div></div>
  </article>`;
}

document.querySelectorAll('[data-year]').forEach(node => { node.textContent = new Date().getFullYear(); });
document.querySelectorAll('[data-whatsapp]').forEach(link => {
  link.href = whatsappLink('Bonjour Home Securix, je souhaite obtenir des informations sur vos solutions.');
});
document.querySelectorAll('.topline-inner a[href^="tel:"]').forEach(link => { link.href = `tel:${contactNumber}`; });

const featuredHolder = document.getElementById('featuredProducts');
if (featuredHolder) featuredHolder.innerHTML = PRODUCTS.filter(product => product.featured).map(productCard).join('');

const productGrid = document.getElementById('productGrid');
if (productGrid) {
  const query = new URLSearchParams(window.location.search);
  let selectedCategory = query.get('category') || '';
  let selectedSubcategory = query.get('subcategory') || '';
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const emptyState = document.getElementById('emptyState');
  const resultLabel = document.getElementById('resultLabel');

  function renderCatalog() {
    const term = searchInput.value.trim().toLocaleLowerCase('fr');
    let shown = PRODUCTS.filter(product => {
      const matchesCategory = !selectedCategory || product.categoryCode === selectedCategory;
      const matchesSubcategory = !selectedSubcategory || product.subcategoryCode === selectedSubcategory;
      const searchable = `${product.name} ${product.description} ${productCategory(product)}`.toLocaleLowerCase('fr');
      return matchesCategory && matchesSubcategory && (!term || searchable.includes(term));
    });
    if (sortSelect.value === 'name') shown = [...shown].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    productGrid.innerHTML = shown.map(productCard).join('');
    productGrid.hidden = !shown.length;
    emptyState.hidden = shown.length > 0;
    resultLabel.textContent = `${shown.length} équipement${shown.length > 1 ? 's' : ''}`;
    document.querySelectorAll('[data-category]').forEach(button => {
      const category = button.dataset.category || '';
      const subcategory = button.dataset.subcategory || '';
      const selected = subcategory ? selectedSubcategory === subcategory : selectedCategory === category && !selectedSubcategory;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => {
    const requested = button.dataset.category || '';
    selectedSubcategory = button.dataset.subcategory || '';
    if (selectedSubcategory && !['SECURITE_ELECTRONIQUE'].includes(requested)) selectedCategory = 'SECURITE_ELECTRONIQUE';
    else selectedCategory = requested;
    renderCatalog();
  }));
  document.getElementById('catalogSearch').addEventListener('submit', event => { event.preventDefault(); renderCatalog(); });
  searchInput.addEventListener('input', renderCatalog);
  sortSelect.addEventListener('change', renderCatalog);
  renderCatalog();
}

const contactForm = document.getElementById('contactForm');
if (contactForm) contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const topic = document.getElementById('contactTopic').value;
  const message = document.getElementById('contactMessage').value.trim();
  const body = `Bonjour Home Securix,\n\nNom : ${name}\nSujet : ${topic}\nMessage : ${message}`;
  window.open(whatsappLink(body), '_blank', 'noopener,noreferrer');
});
