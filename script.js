/* ==========================================
   DATA PRODUK
   ========================================== */
const CATEGORIES = [
  {id:'all',name:'Semua',icon:'fa-border-all'},
  {id:'espresso',name:'Espresso',icon:'fa-coffee'},
  {id:'latte',name:'Latte',icon:'fa-glass-water'},
  {id:'cold-brew',name:'Cold Brew',icon:'fa-snowflake'},
  {id:'frappe',name:'Frappe',icon:'fa-blender'},
  {id:'pastry',name:'Pastry',icon:'fa-cookie-bite'},
  {id:'tea',name:'Tea',icon:'fa-leaf'}
];

let products = [
  {id:1,name:'Espresso Classico',price:22000,category:'espresso',rating:4.8,sold:1243,stock:50,image:'images/produk-1.jpg',desc:'Espresso premium dari biji kopi Arabica pilihan, dipanggang medium untuk cita rasa yang seimbang dan aroma yang memukau.'},
  {id:2,name:'Caramel Macchiato',price:38000,category:'latte',rating:4.7,sold:987,stock:35,image:'images/produk-2.jpg',desc:'Perpaduan sempurna antara espresso, susu panas, dan sirup karamel buatan sendiri. Manisnya pas, kopinya terasa.'},
  {id:3,name:'Cold Brew Original',price:32000,category:'cold-brew',rating:4.9,sold:1567,stock:40,image:'images/produk-3.jpg',desc:'Diseduh selama 24 jam dengan air dingin untuk menghasilkan rasa yang halus, rendah asam, dan sangat menyegarkan.'},
  {id:4,name:'Mocha Frappe',price:42000,category:'frappe',rating:4.6,sold:876,stock:30,image:'images/produk-4.jpg',desc:'Blended ice coffee dengan cokelat Belgia, whipped cream lembut, dan taburan cocoa powder.'},
  {id:5,name:'Vanilla Latte',price:35000,category:'latte',rating:4.7,sold:1102,stock:45,image:'images/produk-5.jpg',desc:'Espresso lembut dengan susu steamed dan vanilla syrup premium dari Madagascar.'},
  {id:6,name:'Double Americano',price:25000,category:'espresso',rating:4.5,sold:765,stock:55,image:'images/produk-6.jpg',desc:'Double shot espresso dengan air panas untuk rasa kopi yang bold, murni, dan mengganggu tidur.'},
  {id:7,name:'Matcha Latte',price:36000,category:'tea',rating:4.8,sold:934,stock:25,image:'images/produk-7.jpg',desc:'Matcha grade ceremonial dari Uji, Jepang. Dicampur dengan susu segar untuk rasa yang creamy dan earthy.'},
  {id:8,name:'Croissant Butter',price:28000,category:'pastry',rating:4.6,sold:543,stock:20,image:'images/produk-8.jpg',desc:'Croissant renyah berlapis 36 kali dengan European butter premium. Dipanggang fresh setiap pagi.'},
  {id:9,name:'Tiramisu Cake',price:45000,category:'pastry',rating:4.9,sold:678,stock:15,image:'images/produk-9.jpg',desc:'Kue tiramisu autentik dengan mascarpone cream, espresso soaking, dan taburan cocoa. Favorit semua orang.'},
  {id:10,name:'Chai Tea Latte',price:33000,category:'tea',rating:4.5,sold:432,stock:30,image:'images/produk-10.jpg',desc:'Teh chai rempah khas India dengan kayu manis, kapulaga, dan jahe. Disajikan dengan susu foamy dan madu.'},
  {id:11,name:'Cookies & Cream Frappe',price:40000,category:'frappe',rating:4.7,sold:765,stock:28,image:'images/produk-11.jpg',desc:'Blended ice cream dengan Oreo crumble, whipped cream, dan drizzle cokelat. Dessert in a cup!'},
  {id:12,name:'Nitro Cold Brew',price:38000,category:'cold-brew',rating:4.8,sold:567,stock:20,image:'images/produk-12.jpg',desc:'Cold brew yang diinfusikan nitrogen untuk tekstur creamy dan smooth seperti stout beer tanpa rasa pahit.'},
  {id:13,name:'Affogato',price:35000,category:'espresso',rating:4.9,sold:445,stock:22,image:'images/produk-13.jpg',desc:'Satu scoop gelato vanilla premium disiram hot espresso. Kontras suhu dan rasa yang sempurna.'},
  {id:14,name:'Brownies Cokelat',price:32000,category:'pastry',rating:4.7,sold:389,stock:18,image:'images/produk-14.jpg',desc:'Brownies cokelat premium yang fudgy di dalam, crispy di luar. Dibuat dengan dark chocolate 70% cocoa.'},
  {id:15,name:'Earl Grey Milk Tea',price:30000,category:'tea',rating:4.6,sold:321,stock:25,image:'images/produk-15.jpg',desc:'Earl Grey tea dengan aroma bergamot, dicampur susu segar dan sedikit madu. Elegan dan menenangkan.'},
  {id:16,name:'Caramel Frappe',price:40000,category:'frappe',rating:4.5,sold:654,stock:32,image:'images/produk-16.jpg',desc:'Blended iced coffee dengan karamel sauce, whipped cream, dan caramel drizzle. Manis legit dan menyegarkan.'}
];

const REVIEWER_NAMES = ['Andi Pratama','Sari Dewi','Budi Santoso','Rina Wati','Dimas Aditya','Maya Putri','Rizky Hidayat','Nurul Aini','Fajar Ramadhan','Lestari Ningsih','Hendra Wijaya','Dian Permata'];
const REVIEW_TEXTS = [
  'Enak banget! Kopinya berasa premium, pasti order lagi.',
  'Sudah jadi langganan. Pelayanan cepat dan rasa konsisten.',
  'Caramel Macchiato-nya the best! Manisnya pas.',
  'Cold Brew-nya segar banget, cocok untuk cuaca panas.',
  'Matcha Latte-nya autentik, berasa seperti di Jepang.',
  'Tiramisu Cake-nya luar biasa! Wajib coba.',
  'Packaging rapi dan aman. Kopinya masih hangat saat sampai.',
  'Harga terjangkau untuk kualitas sebagus ini.',
  'Espresso-nya bold tapi nggak pahit berlebihan. Love it!',
  'Frappe-nya creamy banget, kayak dessert. Recommended!',
  'Pertama kali coba dan langsung ketagihan. Top!',
  'Sudah coba banyak tempat, ini salah satu yang terbaik.'
];

/* ==========================================
   STATE APLIKASI
   ========================================== */
const state = {
  cart: JSON.parse(localStorage.getItem('kmw-cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('kmw-wish') || '[]'),
  user: JSON.parse(localStorage.getItem('kmw-user') || 'null'),
  orders: JSON.parse(localStorage.getItem('kmw-orders') || '[]'),
  reviews: JSON.parse(localStorage.getItem('kmw-reviews') || '{}'),
  category: 'all',
  search: '',
  sort: 'popular',
  currentPage: 'home',
  lang: localStorage.getItem('kmw-lang') || 'id',
  currency: localStorage.getItem('kmw-currency') || 'idr'
};

// Kurs kasar IDR -> USD, silakan sesuaikan sesuai kurs berjalan
const USD_RATE = 16000;
// Kata sandi Admin, silakan ganti sesuai keinginan
const ADMIN_PASSWORD = 'mbahwali123';

/* ==========================================
   UTILITAS
   ========================================== */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const fmt = n => {
  if (state.currency === 'usd') {
    return '$' + (n / USD_RATE).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  }
  return 'Rp ' + n.toLocaleString('id-ID');
};

function generateReviews(productId) {
  if (state.reviews[productId]) return state.reviews[productId];
  const count = 3 + Math.floor(Math.random() * 4);
  const reviews = [];
  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 30) + 1;
    reviews.push({
      name: REVIEWER_NAMES[Math.floor(Math.random() * REVIEWER_NAMES.length)],
      rating: 4 + Math.random(),
      text: REVIEW_TEXTS[Math.floor(Math.random() * REVIEW_TEXTS.length)],
      date: new Date(Date.now() - daysAgo * 86400000).toLocaleDateString('id-ID', {day:'numeric',month:'short',year:'numeric'})
    });
  }
  state.reviews[productId] = reviews;
  saveReviews();
  return reviews;
}

function saveCart() { localStorage.setItem('kmw-cart', JSON.stringify(state.cart)); }
function saveWish() { localStorage.setItem('kmw-wish', JSON.stringify(state.wishlist)); }
function saveUser() { localStorage.setItem('kmw-user', JSON.stringify(state.user)); }
function saveOrders() { localStorage.setItem('kmw-orders', JSON.stringify(state.orders)); }
function saveReviews() { localStorage.setItem('kmw-reviews', JSON.stringify(state.reviews)); }

function renderStars(rating, size = 'text-xs') {
  let h = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) h += `<i class="fas fa-star text-amber-400 ${size}"></i>`;
    else if (rating >= i - 0.5) h += `<i class="fas fa-star-half-stroke text-amber-400 ${size}"></i>`;
    else h += `<i class="far fa-star text-amber-400 ${size}"></i>`;
  }
  return h;
}

function toast(msg, type = 'success') {
  const c = $('#toastContainer');
  const icons = {success:'fa-check-circle text-green-500', error:'fa-exclamation-circle text-red-500', info:'fa-info-circle text-blue-500', warning:'fa-exclamation-triangle text-amber-500'};
  const t = document.createElement('div');
  t.className = 'toast-in bg-white rounded-xl shadow-lg p-3 flex items-center gap-3 border border-gray-100';
  t.innerHTML = `<i class="fas ${icons[type]} text-lg"></i><span class="text-sm text-gray-700 flex-1">${msg}</span><button onclick="this.parentElement.remove()" class="text-gray-300 hover:text-gray-500"><i class="fas fa-times text-xs"></i></button>`;
  c.appendChild(t);
  setTimeout(() => { t.classList.replace('toast-in','toast-out'); setTimeout(() => t.remove(), 300); }, 3000);
}

/* ==========================================
   NAVIGASI
   ========================================== */
function goAdmin() {
  if (sessionStorage.getItem('kmw-admin-unlocked') === '1') {
    navigate('admin');
  } else {
    openAdminLogin();
  }
}

function openAdminLogin() {
  const m = $('#adminLoginModal');
  $('#adminPassInput').value = '';
  $('#adminPassErr').classList.add('hidden');
  m.classList.remove('hidden');
  requestAnimationFrame(() => { m.classList.add('modal-open'); $('#adminLoginModalContent').classList.add('modal-content'); });
  setTimeout(() => $('#adminPassInput').focus(), 300);
}

function closeAdminLogin() {
  const m = $('#adminLoginModal');
  m.classList.remove('modal-open');
  $('#adminLoginModalContent').classList.remove('modal-content');
  setTimeout(() => m.classList.add('hidden'), 300);
}

function submitAdminLogin(e) {
  e.preventDefault();
  const pass = $('#adminPassInput').value;
  if (pass === ADMIN_PASSWORD) {
    sessionStorage.setItem('kmw-admin-unlocked', '1');
    closeAdminLogin();
    navigate('admin');
    toast('Berhasil masuk ke Dashboard Admin');
  } else {
    $('#adminPassErr').classList.remove('hidden');
  }
}

function navigate(page) {
  state.currentPage = page;
  $$('[data-page]').forEach(el => el.classList.add('hidden'));
  const target = $(`#page-${page}`);
  if (target) target.classList.remove('hidden');
  window.scrollTo({top: 0, behavior: 'smooth'});
  // Update mobile nav
  $$('.mob-nav').forEach(b => {
    b.classList.toggle('text-coffee-700', b.dataset.nav === page || (page === 'home' && b.dataset.nav === 'home'));
    b.classList.toggle('text-gray-400', b.dataset.nav !== page && !(page === 'home' && b.dataset.nav === 'home'));
  });
  if (page === 'checkout') renderCheckout();
  if (page === 'admin') renderAdmin();
  if (page === 'profile') renderProfile();
}

/* ==========================================
   KATEGORI & FILTER
   ========================================== */
function renderCatBar() {
  const bar = $('#catBar');
  bar.innerHTML = CATEGORIES.map(c =>
    `<button class="cat-btn shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition text-gray-500 hover:text-gray-700 ${state.category === c.id ? 'cat-active' : 'hover:bg-gray-100'}" data-cat="${c.id}" onclick="filterCategory('${c.id}')"><i class="fas ${c.icon} mr-1"></i>${c.name}</button>`
  ).join('');
}

function filterCategory(cat) {
  state.category = cat;
  renderCatBar();
  applyFilters();
  // Update judul section
  const catObj = CATEGORIES.find(c => c.id === cat);
  $('#sectionTitle').textContent = cat === 'all' ? T('sectionTitleDefault') : `${T('menuWord')} ${catObj.name}`;
}

function applyFilters() {
  state.sort = $('#sortSelect').value;
  let filtered = [...products];
  // Filter kategori
  if (state.category !== 'all') filtered = filtered.filter(p => p.category === state.category);
  // Filter pencarian
  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  // Sort
  switch (state.sort) {
    case 'popular': filtered.sort((a, b) => b.sold - a.sold); break;
    case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
    case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
    case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
    case 'newest': filtered.sort((a, b) => b.id - a.id); break;
  }
  renderProducts(filtered);
}

function doSearch(mobile = false) {
  const input = mobile ? $('#mobileSearchInput') : $('#searchInput');
  state.search = input.value;
  // Sinkronkan input desktop dan mobile
  if (!mobile) $('#mobileSearchInput').value = input.value;
  else $('#searchInput').value = input.value;
  if (state.currentPage !== 'home') navigate('home');
  applyFilters();
}

let searchTimeout;
 $('#searchInput').addEventListener('input', e => { clearTimeout(searchTimeout); searchTimeout = setTimeout(() => doSearch(), 300); });
 $('#mobileSearchInput').addEventListener('input', e => { clearTimeout(searchTimeout); searchTimeout = setTimeout(() => doSearch(true), 300); });

/* ==========================================
   RENDER PRODUK
   ========================================== */
function renderProducts(list) {
  const grid = $('#productGrid');
  const empty = $('#emptyState');
  if (!list.length) { grid.innerHTML = ''; empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  grid.innerHTML = list.map(p => {
    const inWish = state.wishlist.includes(p.id);
    return `
    <div class="bg-white rounded-2xl overflow-hidden shadow-sm card-hover cursor-pointer group" onclick="openProduct(${p.id})">
      <div class="relative overflow-hidden aspect-square bg-gray-100">
        <img src="${p.image}" alt="${p.name}" class="card-img w-full h-full object-cover" loading="lazy">
        <button onclick="event.stopPropagation();toggleWish(${p.id})" class="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm transition hover:scale-110 ${inWish ? 'text-red-500' : 'text-gray-300'}">
          <i class="${inWish ? 'fas' : 'far'} fa-heart text-sm"></i>
        </button>
        <span class="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[10px] font-semibold px-2 py-0.5 rounded-full text-gray-600 capitalize">${p.category.replace('-',' ')}</span>
      </div>
      <div class="p-3">
        <h3 class="text-sm font-medium text-gray-800 leading-tight mb-1 line-clamp-2 min-h-[2.5em]">${p.name}</h3>
        <div class="flex items-center gap-1.5 mb-1.5">
          <div class="flex">${renderStars(p.rating, 'text-[10px]')}</div>
          <span class="text-[10px] text-gray-400">${p.rating}</span>
          <span class="text-[10px] text-gray-300">|</span>
          <span class="text-[10px] text-gray-400">${p.sold > 999 ? (p.sold/1000).toFixed(1)+'rb' : p.sold} terjual</span>
        </div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-sm font-bold" style="color:var(--red)">${fmt(p.price)}</span>
          <button onclick="event.stopPropagation();addToCart(${p.id})" class="w-8 h-8 rounded-lg text-white flex items-center justify-center text-xs transition hover:opacity-90 active:scale-90 shrink-0" style="background:var(--gradient)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
    </div>`;
  }).join('');
}

/* ==========================================
   DETAIL PRODUK
   ========================================== */
function openProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  state.openProductId = id;
  const reviews = generateReviews(id);
  const inWish = state.wishlist.includes(id);
  const avgReview = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : p.rating;

  $('#productModalContent').innerHTML = `
    <button onclick="closeProduct()" class="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-gray-500 hover:bg-white shadow-sm transition"><i class="fas fa-times text-sm"></i></button>
    <div class="md:flex">
      <div class="md:w-1/2 aspect-square bg-gray-100 relative">
        <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover">
      </div>
      <div class="md:w-1/2 p-5 md:p-6">
        <span class="inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-full capitalize mb-2" style="background:linear-gradient(135deg,rgba(111,78,55,.12),rgba(169,116,79,.12));color:var(--red)">${p.category.replace('-',' ')}</span>
        <h2 class="font-display text-xl font-bold mb-2">${p.name}</h2>
        <div class="flex items-center gap-2 mb-3">
          <div class="flex">${renderStars(parseFloat(avgReview))}</div>
          <span class="text-sm font-semibold text-gray-700">${avgReview}</span>
          <span class="text-xs text-gray-400">(${reviews.length} ulasan)</span>
          <span class="text-xs text-gray-400">|</span>
          <span class="text-xs text-gray-400">${p.sold} terjual</span>
        </div>
        <p class="text-2xl font-bold mb-4" style="color:var(--red)">${fmt(p.price)}</p>
        <p class="text-sm text-gray-500 leading-relaxed mb-5">${p.desc}</p>
        <p class="text-xs text-gray-400 mb-5">Stok tersedia: <span class="font-semibold text-green-600">${p.stock}</span></p>
        <div class="flex gap-2">
          <button onclick="addToCart(${p.id});closeProduct()" class="flex-1 py-2.5 rounded-xl text-white font-semibold text-sm transition hover:opacity-90 active:scale-[.98] flex items-center justify-center gap-2" style="background:var(--gradient)"><i class="fas fa-shopping-bag"></i>Tambah ke Keranjang</button>
          <button onclick="toggleWish(${p.id});openProduct(${p.id})" class="w-11 h-11 rounded-xl border-2 flex items-center justify-center transition hover:scale-105 ${inWish ? 'border-red-200 bg-red-50 text-red-500' : 'border-gray-200 text-gray-300 hover:text-red-400 hover:border-red-200'}"><i class="${inWish ? 'fas' : 'far'} fa-heart"></i></button>
        </div>
        <hr class="my-5 border-gray-100">
        <h4 class="font-semibold text-sm mb-3">Ulasan Pembeli</h4>
        <div class="space-y-3 max-h-48 overflow-y-auto pr-1">
          ${reviews.map(r => `
            <div class="flex gap-3">
              <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style="background:var(--gradient)">${r.name.charAt(0)}</div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 flex-wrap"><span class="text-xs font-semibold">${r.name}</span><div class="flex">${renderStars(r.rating, 'text-[9px]')}</div><span class="text-[10px] text-gray-400">${r.date}</span></div>
                <p class="text-xs text-gray-500 mt-0.5 leading-relaxed">${r.text}</p>
              </div>
            </div>
          `).join('')}
        </div>
        <button onclick="addReviewForm(${p.id})" class="mt-3 text-xs font-semibold flex items-center gap-1 transition hover:opacity-70" style="color:var(--blue)"><i class="fas fa-pen"></i>Tulis Ulasan</button>
      </div>
    </div>`;

  const modal = $('#productModal');
  const content = $('#productModalContent');
  modal.classList.remove('hidden');
  requestAnimationFrame(() => { modal.classList.add('modal-open'); content.classList.add('modal-content'); });
}

function closeProduct() {
  const modal = $('#productModal');
  const content = $('#productModalContent');
  modal.classList.remove('modal-open');
  content.classList.remove('modal-content');
  setTimeout(() => modal.classList.add('hidden'), 300);
}

function addReviewForm(productId) {
  const p = products.find(x => x.id === productId);
  let selectedRating = 5;
  // Ganti bagian bawah modal dengan form review
  const modalContent = $('#productModalContent');
  const reviewSection = modalContent.querySelector('.space-y-3.max-h-48');
  const btnContainer = reviewSection.parentElement;
  
  const form = document.createElement('div');
  form.className = 'mt-3 bg-gray-50 rounded-xl p-4';
  form.innerHTML = `
    <p class="text-xs font-semibold mb-2">Tulis ulasan untuk ${p.name}</p>
    <div class="star-input flex gap-1 mb-2" id="starInput">${[1,2,3,4,5].map(i => `<i class="fas fa-star text-lg text-amber-400" data-star="${i}"></i>`).join('')}</div>
    <textarea id="reviewText" rows="2" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs resize-none" placeholder="Bagikan pengalaman kamu..."></textarea>
    <div class="flex gap-2 mt-2">
      <button onclick="submitReview(${productId})" class="text-xs font-semibold text-white px-4 py-1.5 rounded-lg" style="background:var(--gradient)">Kirim</button>
      <button onclick="this.closest('.bg-gray-50').remove()" class="text-xs text-gray-400 px-3 py-1.5 hover:text-gray-600">Batal</button>
    </div>`;
  // Hapus form lama jika ada
  const old = btnContainer.querySelector('.bg-gray-50');
  if (old) old.remove();
  btnContainer.appendChild(form);

  // Star input interaction
  const stars = form.querySelectorAll('#starInput i');
  stars.forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.dataset.star);
      stars.forEach((s, idx) => s.style.opacity = idx < selectedRating ? '1' : '0.3');
    });
    star.addEventListener('mouseenter', () => {
      const val = parseInt(star.dataset.star);
      stars.forEach((s, idx) => s.style.opacity = idx < val ? '1' : '0.3');
    });
  });
  form.querySelector('#starInput').addEventListener('mouseleave', () => {
    stars.forEach((s, idx) => s.style.opacity = idx < selectedRating ? '1' : '0.3');
  });

  // Simpan rating yang dipilih
  form.dataset.rating = selectedRating;
}

function submitReview(productId) {
  const form = document.querySelector('#productModalContent .bg-gray-50');
  const text = form.querySelector('#reviewText').value.trim();
  const rating = parseInt(form.querySelector('#starInput').dataset.rating) || 5;
  if (!text) { toast('Tulis ulasan terlebih dahulu', 'warning'); return; }
  if (!state.user) { toast('Masuk terlebih dahulu untuk menulis ulasan', 'warning'); return; }
  
  if (!state.reviews[productId]) state.reviews[productId] = [];
  state.reviews[productId].unshift({
    name: state.user.name,
    rating,
    text,
    date: new Date().toLocaleDateString('id-ID', {day:'numeric',month:'short',year:'numeric'})
  });
  saveReviews();
  toast('Ulasan berhasil ditambahkan!');
  openProduct(productId); // Re-render
}

/* ==========================================
   WISHLIST
   ========================================== */
function toggleWish(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) { state.wishlist.push(id); toast('Ditambahkan ke wishlist', 'info'); }
  else { state.wishlist.splice(idx, 1); toast('Dihapus dari wishlist', 'info'); }
  saveWish();
  applyFilters();
}

function showWishlistPage() {
  if (!state.wishlist.length) { toast('Wishlist kosong', 'info'); return; }
  state.category = 'all'; state.search = '';
  const list = products.filter(p => state.wishlist.includes(p.id));
  $('#sectionTitle').textContent = T('wishlistTitle');
  renderCatBar();
  renderProducts(list);
  navigate('home');
}

/* ==========================================
   KERANJANG BELANJA (Prioritas #1, #2, #3)
   ========================================== */
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = state.cart.find(c => c.id === id);
  if (existing) {
    if (existing.qty >= p.stock) { toast('Stok tidak mencukupi', 'warning'); return; }
    existing.qty++;
  } else {
    state.cart.push({id, qty: 1});
  }
  saveCart();
  updateCartUI();
  toast(`${p.name} ditambahkan ke keranjang`);
  // Animasi badge
  const badge = $('#cartBadge');
  badge.style.transform = 'scale(1.4)';
  setTimeout(() => badge.style.transform = 'scale(1)', 200);
}

function updateCartQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  const p = products.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  if (p && item.qty > p.stock) { item.qty = p.stock; toast('Stok tidak mencukupi', 'warning'); }
  saveCart();
  renderCartItems();
  updateCartUI();
}

function removeFromCart(id) {
  const p = products.find(x => x.id === id);
  state.cart = state.cart.filter(c => c.id !== id);
  saveCart();
  renderCartItems();
  updateCartUI();
  if (p) toast(`${p.name} dihapus dari keranjang`, 'info');
}

function getCartSubtotal() {
  return state.cart.reduce((sum, c) => {
    const p = products.find(x => x.id === c.id);
    return sum + (p ? p.price * c.qty : 0);
  }, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, c) => sum + c.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  const badge = $('#cartBadge');
  const badgeMob = $('#cartBadgeMob');
  const cartCountEl = $('#cartCount');
  if (count > 0) {
    badge.textContent = count > 99 ? '99+' : count;
    badge.classList.remove('hidden');
    badgeMob.textContent = count > 99 ? '99+' : count;
    badgeMob.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
    badgeMob.classList.add('hidden');
  }
  cartCountEl.textContent = `(${count})`;
  // Tampilkan/sembunyikan footer keranjang
  $('#cartFooter').classList.toggle('hidden', count === 0);
  // Update total di keranjang
  $('#cartSubtotal').textContent = fmt(getCartSubtotal());
  $('#cartTotal').textContent = fmt(getCartSubtotal());
}

function renderCartItems() {
  const container = $('#cartItems');
  if (!state.cart.length) {
    container.innerHTML = `<div class="flex flex-col items-center justify-center h-full text-gray-300"><i class="fas fa-shopping-bag text-4xl mb-3"></i><p class="text-sm">${T('cartEmpty')}</p><button onclick="toggleCart()" class="text-xs font-semibold mt-2" style="color:var(--blue)">${T('startShopping')}</button></div>`;
    return;
  }
  container.innerHTML = state.cart.map(c => {
    const p = products.find(x => x.id === c.id);
    if (!p) return '';
    return `
    <div class="flex gap-3 bg-gray-50 rounded-xl p-3">
      <img src="${p.image}" alt="${p.name}" class="w-16 h-16 rounded-lg object-cover shrink-0">
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-medium text-gray-800 truncate">${p.name}</h4>
        <p class="text-xs font-bold mt-0.5" style="color:var(--red)">${fmt(p.price)}</p>
        <div class="flex items-center justify-between mt-2">
          <div class="flex items-center gap-0 bg-white rounded-lg border border-gray-200">
            <button onclick="updateCartQty(${p.id},-1)" class="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-red-500 transition text-xs"><i class="fas fa-minus"></i></button>
            <span class="w-8 text-center text-xs font-semibold">${c.qty}</span>
            <button onclick="updateCartQty(${p.id},1)" class="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-blue-500 transition text-xs"><i class="fas fa-plus"></i></button>
          </div>
          <div class="text-right">
            <p class="text-xs font-bold text-gray-800">${fmt(p.price * c.qty)}</p>
            <button onclick="removeFromCart(${p.id})" class="text-[10px] text-gray-400 hover:text-red-500 transition mt-0.5"><i class="fas fa-trash-alt mr-0.5"></i>Hapus</button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

function toggleCart() {
  const sidebar = $('#cartSidebar');
  const overlay = $('#cartOverlay');
  const isOpen = sidebar.classList.contains('sidebar-open');
  if (isOpen) {
    sidebar.classList.remove('sidebar-open');
    overlay.style.opacity = '0';
    setTimeout(() => overlay.classList.add('hidden'), 300);
  } else {
    renderCartItems();
    overlay.classList.remove('hidden');
    requestAnimationFrame(() => { overlay.style.opacity = '1'; sidebar.classList.add('sidebar-open'); });
  }
}

function goCheckout() {
  if (!state.cart.length) { toast('Keranjang masih kosong', 'warning'); return; }
  if (!state.user) { toggleCart(); toast('Masuk terlebih dahulu untuk checkout', 'warning'); setTimeout(() => openAuth(), 400); return; }
  toggleCart();
  navigate('checkout');
}

/* ==========================================
   CHECKOUT (Prioritas #5 - Validasi)
   ========================================== */
function updateCheckoutTotals() {
  const itemsEl = $('#ckItems');
  const subtotal = getCartSubtotal();
  const shipping = subtotal >= 50000 ? 0 : 10000;
  const service = Math.round(subtotal * 0.03);
  const total = subtotal + shipping + service;

  itemsEl.innerHTML = state.cart.map(c => {
    const p = products.find(x => x.id === c.id);
    if (!p) return '';
    return `<div class="flex items-center gap-3"><img src="${p.image}" class="w-10 h-10 rounded-lg object-cover"><div class="flex-1 min-w-0"><p class="text-xs font-medium truncate">${p.name}</p><p class="text-[10px] text-gray-400">x${c.qty}</p></div><span class="text-xs font-semibold shrink-0">${fmt(p.price * c.qty)}</span></div>`;
  }).join('');

  $('#ckSubtotal').textContent = fmt(subtotal);
  $('#ckShipping').textContent = shipping === 0 ? 'GRATIS' : fmt(shipping);
  $('#ckShipping').style.color = shipping === 0 ? '#16A34A' : '';
  $('#ckService').textContent = fmt(service);
  $('#ckTotal').textContent = fmt(total);
}

function renderCheckout() {
  updateCheckoutTotals();
  // Pre-fill user data
  if (state.user) {
    $('#ckName').value = state.user.name || '';
    $('#ckPhone').value = state.user.phone || '';
    $('#ckAddress').value = state.user.address || '';
  }
  // Reset error
  $$('#page-checkout .text-red-500').forEach(el => el.classList.add('hidden'));
  // Reset panel detail pembayaran
  $$('input[name="payment"]').forEach(r => r.checked = false);
  updatePaymentDetail();
}

function updatePaymentDetail() {
  const method = document.querySelector('input[name="payment"]:checked')?.value;
  $('#payDetailTransfer').classList.toggle('hidden', method !== 'transfer');
  $('#payDetailVA').classList.toggle('hidden', method !== 'va');
  $('#payDetailQris').classList.toggle('hidden', method !== 'qris');
  $('#payDetailDana').classList.toggle('hidden', method !== 'dana');
  $('#payDetailGopay').classList.toggle('hidden', method !== 'gopay');
}

function copyText(text, btnEl) {
  navigator.clipboard.writeText(text).then(() => {
    toast('Nomor berhasil disalin', 'success');
    if (btnEl) {
      const original = btnEl.innerHTML;
      btnEl.innerHTML = '<i class="fas fa-check mr-1"></i>Tersalin';
      setTimeout(() => { btnEl.innerHTML = original; }, 1500);
    }
  }).catch(() => toast('Gagal menyalin, salin manual ya', 'warning'));
}

function placeOrder() {
  let valid = true;
  const name = $('#ckName').value.trim();
  const phone = $('#ckPhone').value.trim();
  const address = $('#ckAddress').value.trim();
  const payment = document.querySelector('input[name="payment"]:checked');

  // Validasi nama
  if (!name) { showErr('ckNameErr', 'Nama lengkap wajib diisi'); valid = false; } else hideErr('ckNameErr');
  // Validasi telepon
  if (!phone) { showErr('ckPhoneErr', 'Nomor telepon wajib diisi'); valid = false; }
  else if (!/^[0-9]{10,13}$/.test(phone)) { showErr('ckPhoneErr', 'Nomor telepon tidak valid (10-13 digit)'); valid = false; }
  else hideErr('ckPhoneErr');
  // Validasi alamat
  if (!address) { showErr('ckAddrErr', 'Alamat wajib diisi'); valid = false; }
  else if (address.length < 10) { showErr('ckAddrErr', 'Alamat terlalu singkat (min. 10 karakter)'); valid = false; }
  else hideErr('ckAddrErr');
  // Validasi pembayaran
  if (!payment) { showErr('ckPayErr', 'Pilih metode pembayaran'); valid = false; } else hideErr('ckPayErr');
  // Validasi keranjang
  if (!state.cart.length) { toast('Keranjang kosong', 'error'); return; }

  if (!valid) { toast('Lengkapi semua data yang diperlukan', 'error'); return; }

  // Buat pesanan
  const subtotal = getCartSubtotal();
  const shipping = subtotal >= 50000 ? 0 : 10000;
  const service = Math.round(subtotal * 0.03);
  const orderId = 'KMW-' + Date.now().toString(36).toUpperCase();

  const order = {
    id: orderId,
    items: state.cart.map(c => { const p = products.find(x => x.id === c.id); return {name:p?.name, qty:c.qty, price:p?.price, subtotal:p?p.price*c.qty:0}; }),
    name, phone, address,
    notes: $('#ckNotes').value.trim(),
    payment: payment.value,
    subtotal, shipping, service,
    total: subtotal + shipping + service,
    date: new Date().toLocaleDateString('id-ID', {day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}),
    status: 'Diproses'
  };

  state.orders.push(order);
  saveOrders();

  // Update stok & sold
  state.cart.forEach(c => {
    const p = products.find(x => x.id === c.id);
    if (p) { p.stock = Math.max(0, p.stock - c.qty); p.sold += c.qty; }
  });

  // Kosongkan keranjang
  state.cart = [];
  saveCart();
  updateCartUI();

  // Simpan data user
  if (state.user) {
    state.user.name = name;
    state.user.phone = phone;
    state.user.address = address;
    saveUser();
  }

  // Tampilkan modal sukses
  $('#successOrderId').textContent = `Order ID: ${orderId}`;
  const sm = $('#successModal');
  sm.classList.remove('hidden');
  requestAnimationFrame(() => { sm.classList.add('modal-open'); sm.querySelector('div').classList.add('modal-content'); });

  // Reset form
  $('#ckName').value = ''; $('#ckPhone').value = ''; $('#ckAddress').value = ''; $('#ckNotes').value = '';
  $$('input[name="payment"]').forEach(r => r.checked = false);
}

function showErr(id, msg) { const el = document.getElementById(id); el.textContent = msg; el.classList.remove('hidden'); }
function hideErr(id) { document.getElementById(id).classList.add('hidden'); }

function closeSuccess() {
  const sm = $('#successModal');
  sm.classList.remove('modal-open');
  sm.querySelector('div').classList.remove('modal-content');
  setTimeout(() => sm.classList.add('hidden'), 300);
  navigate('home');
}

/* ==========================================
   AUTH (LOGIN/REGISTER)
   ========================================== */
function openAuth() {
  switchAuthTab('login');
  const m = $('#authModal');
  m.classList.remove('hidden');
  requestAnimationFrame(() => { m.classList.add('modal-open'); $('#authModalContent').classList.add('modal-content'); });
}

function closeAuth() {
  const m = $('#authModal');
  m.classList.remove('modal-open');
  $('#authModalContent').classList.remove('modal-content');
  setTimeout(() => m.classList.add('hidden'), 300);
}

function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  $('#loginForm').classList.toggle('hidden', !isLogin);
  $('#registerForm').classList.toggle('hidden', isLogin);
  $('#tabLogin').classList.toggle('bg-white', isLogin);
  $('#tabLogin').classList.toggle('shadow', isLogin);
  $('#tabLogin').classList.toggle('text-gray-800', isLogin);
  $('#tabLogin').classList.toggle('text-gray-400', !isLogin);
  $('#tabRegister').classList.toggle('bg-white', !isLogin);
  $('#tabRegister').classList.toggle('shadow', !isLogin);
  $('#tabRegister').classList.toggle('text-gray-800', !isLogin);
  $('#tabRegister').classList.toggle('text-gray-400', isLogin);
  $('#authSubtitle').textContent = isLogin ? T('authSubtitleLogin') : T('authSubtitleRegister');
}

function doLogin(e) {
  e.preventDefault();
  const email = $('#loginEmail').value.trim();
  const pass = $('#loginPass').value;
  // Simulasi login: terima email & password apapun
  state.user = { name: email.split('@')[0], email, phone: '', address: '' };
  saveUser();
  closeAuth();
  updateUserUI();
  toast(`Selamat datang, ${state.user.name}!`);
}

function doRegister(e) {
  e.preventDefault();
  const name = $('#regName').value.trim();
  const email = $('#regEmail').value.trim();
  const pass = $('#regPass').value;
  if (pass.length < 6) { toast('Password minimal 6 karakter', 'warning'); return; }
  state.user = { name, email, phone: '', address: '' };
  saveUser();
  closeAuth();
  updateUserUI();
  toast(`Akun berhasil dibuat! Selamat datang, ${name}!`);
}

function doLogout() {
  state.user = null;
  sessionStorage.removeItem('kmw-admin-unlocked');
  localStorage.removeItem('kmw-user');
  updateUserUI();
  toggleUserDrop();
  toast('Berhasil keluar', 'info');
  navigate('home');
}

function updateUserUI() {
  if (state.user) {
    $('#authArea').classList.add('hidden');
    $('#userArea').classList.remove('hidden');
    $('#userNameDisp').textContent = state.user.name;
  } else {
    $('#authArea').classList.remove('hidden');
    $('#userArea').classList.add('hidden');
  }
}

function toggleUserDrop() {
  $('#userDrop').classList.toggle('hidden');
}

// Tutup dropdown saat klik di luar
document.addEventListener('click', e => {
  const ud = $('#userDrop');
  if (!ud.classList.contains('hidden') && !e.target.closest('#userArea')) ud.classList.add('hidden');
});

function toggleMobileSearch() {
  $('#mobileSearch').classList.toggle('hidden');
  if (!$('#mobileSearch').classList.contains('hidden')) $('#mobileSearchInput').focus();
}

/* ==========================================
   ADMIN DASHBOARD
   ========================================== */
function renderAdmin() {
  // Stats
  $('#adStatProd').textContent = products.length;
  $('#adStatOrder').textContent = state.orders.length;
  const totalRev = state.orders.reduce((s, o) => s + o.total, 0);
  $('#adStatRev').textContent = fmt(totalRev);
  const avgRating = products.length ? (products.reduce((s, p) => s + p.rating, 0) / products.length).toFixed(1) : '0';
  $('#adStatRate').textContent = avgRating;

  // Tabel produk
  $('#adProductTable').innerHTML = products.map(p => `
    <tr class="border-t border-gray-50 hover:bg-gray-50 transition">
      <td class="px-4 py-3"><div class="flex items-center gap-3"><img src="${p.image}" class="w-10 h-10 rounded-lg object-cover"><span class="text-sm font-medium truncate max-w-[150px]">${p.name}</span></div></td>
      <td class="px-4 py-3 hidden sm:table-cell"><span class="text-xs bg-gray-100 px-2 py-0.5 rounded-full capitalize">${p.category.replace('-',' ')}</span></td>
      <td class="px-4 py-3 text-sm font-semibold">${fmt(p.price)}</td>
      <td class="px-4 py-3 hidden md:table-cell text-sm ${p.stock < 10 ? 'text-red-500 font-semibold' : ''}">${p.stock}</td>
      <td class="px-4 py-3 text-right">
        <button onclick="editProduct(${p.id})" class="text-blue-500 hover:text-blue-700 text-xs mr-2"><i class="fas fa-edit"></i></button>
        <button onclick="deleteProduct(${p.id})" class="text-red-400 hover:text-red-600 text-xs"><i class="fas fa-trash-alt"></i></button>
      </td>
    </tr>
  `).join('');

  // Riwayat pesanan
  const ordersEl = $('#adOrders');
  if (!state.orders.length) {
    ordersEl.innerHTML = '<p class="p-6 text-center text-sm text-gray-400">Belum ada pesanan</p>';
  } else {
    ordersEl.innerHTML = state.orders.slice().reverse().map(o => `
      <div class="p-4 hover:bg-gray-50 transition">
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-2"><span class="text-xs font-bold text-gray-800">${o.id}</span><span class="text-[10px] px-2 py-0.5 rounded-full font-semibold ${o.status === 'Diproses' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}">${o.status}</span></div>
          <span class="text-[10px] text-gray-400">${o.date}</span>
        </div>
        <p class="text-xs text-gray-500">${o.items.map(i => `${i.name} x${i.qty}`).join(', ')}</p>
        <div class="flex items-center justify-between mt-2"><span class="text-xs text-gray-400">${o.name} — ${o.payment.toUpperCase()}</span><span class="text-sm font-bold" style="color:var(--red)">${fmt(o.total)}</span></div>
      </div>
    `).join('');
  }
}

function openAddProduct() {
  $('#adModalTitle').textContent = 'Tambah Produk';
  $('#adEditId').value = '';
  $('#adProdName').value = '';
  $('#adProdPrice').value = '';
  $('#adProdStock').value = '';
  $('#adProdCat').value = 'espresso';
  $('#adProdDesc').value = '';
  openAdminModal();
}

function editProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  $('#adModalTitle').textContent = 'Edit Produk';
  $('#adEditId').value = id;
  $('#adProdName').value = p.name;
  $('#adProdPrice').value = p.price;
  $('#adProdStock').value = p.stock;
  $('#adProdCat').value = p.category;
  $('#adProdDesc').value = p.desc;
  openAdminModal();
}

function saveProduct(e) {
  e.preventDefault();
  const editId = $('#adEditId').value;
  const data = {
    name: $('#adProdName').value.trim(),
    price: parseInt($('#adProdPrice').value),
    stock: parseInt($('#adProdStock').value),
    category: $('#adProdCat').value,
    desc: $('#adProdDesc').value.trim()
  };

  if (editId) {
    const p = products.find(x => x.id === parseInt(editId));
    if (p) Object.assign(p, data);
    toast('Produk berhasil diperbarui');
  } else {
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    products.push({id: newId, ...data, rating: 4.5, sold: 0, image: `images/produk-1.jpg`});
    toast('Produk berhasil ditambahkan');
  }
  closeAdminModal();
  renderAdmin();
  applyFilters();
}

function deleteProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  // Konfirmasi via inline (bukan alert)
  if (!confirm(`Hapus produk "${p.name}"?`)) return; // Satu-satunya confirm yang diperlukan untuk aksi destruktif admin
  products = products.filter(x => x.id !== id);
  state.cart = state.cart.filter(c => c.id !== id);
  state.wishlist = state.wishlist.filter(w => w !== id);
  saveCart(); saveWish(); updateCartUI();
  renderAdmin();
  applyFilters();
  toast('Produk berhasil dihapus', 'info');
}

function openAdminModal() {
  const m = $('#adminModal');
  m.classList.remove('hidden');
  requestAnimationFrame(() => { m.classList.add('modal-open'); m.querySelector('div').classList.add('modal-content'); });
}

function closeAdminModal() {
  const m = $('#adminModal');
  m.classList.remove('modal-open');
  m.querySelector('div').classList.remove('modal-content');
  setTimeout(() => m.classList.add('hidden'), 300);
}

/* ==========================================
   PROFIL PEMBELI
   ========================================== */
function renderProfile() {
  const guard = $('#profileGuard');
  const content = $('#profileContent');
  if (!state.user) {
    guard.classList.remove('hidden');
    content.classList.add('hidden');
    return;
  }
  guard.classList.add('hidden');
  content.classList.remove('hidden');

  $('#profName').textContent = state.user.name || '-';
  $('#profEmail').textContent = state.user.email || '-';
  $('#profNameInput').value = state.user.name || '';
  $('#profPhoneInput').value = state.user.phone || '';
  $('#profAddressInput').value = state.user.address || '';

  const myOrders = state.orders.filter(o => !state.user.email || o.email === state.user.email || o.name === state.user.name);
  $('#profOrderCount').textContent = myOrders.length;
  $('#profTotalSpent').textContent = fmt(myOrders.reduce((s, o) => s + o.total, 0));

  const ordersEl = $('#profOrders');
  if (!myOrders.length) {
    ordersEl.innerHTML = `<p class="p-6 text-center text-sm text-gray-400" data-i18n="profileNoOrders">${T('profileNoOrders')}</p>`;
  } else {
    ordersEl.innerHTML = myOrders.slice().reverse().map(o => `
      <div class="p-4 hover:bg-gray-50 transition">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold text-gray-800">${o.id}</span>
          <span class="text-[10px] text-gray-400">${o.date}</span>
        </div>
        <p class="text-xs text-gray-500">${o.items.map(i => `${i.name} x${i.qty}`).join(', ')}</p>
        <div class="flex items-center justify-between mt-2"><span class="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-amber-100 text-amber-700">${o.status}</span><span class="text-sm font-bold" style="color:var(--red)">${fmt(o.total)}</span></div>
      </div>
    `).join('');
  }
}

function saveProfileInfo(e) {
  e.preventDefault();
  if (!state.user) return;
  state.user.name = $('#profNameInput').value.trim();
  state.user.phone = $('#profPhoneInput').value.trim();
  state.user.address = $('#profAddressInput').value.trim();
  saveUser();
  updateUserUI();
  renderProfile();
  toast(T('toastProfileSaved'));
}

function changePassword(e) {
  e.preventDefault();
  const p1 = $('#newPassInput').value;
  const p2 = $('#confirmPassInput').value;
  if (p1.length < 6) { toast(T('toastPassTooShort'), 'warning'); return; }
  if (p1 !== p2) { toast(T('toastPassMismatch'), 'warning'); return; }
  if (state.user) { state.user.password = p1; saveUser(); }
  $('#newPassInput').value = '';
  $('#confirmPassInput').value = '';
  toast(T('toastPassChanged'));
}

/* ==========================================
   FAQ / TANYA JAWAB
   ========================================== */
const FAQ_DATA = [
  {q:{id:'Bagaimana cara memesan di Kopi Mbah Wali?', en:'How do I place an order at Kopi Mbah Wali?'},
   a:{id:'Pilih menu favoritmu, klik tombol tambah (+) untuk memasukkan ke keranjang, lalu buka keranjang dan klik "Checkout". Isi data pengiriman dan pilih metode pembayaran, lalu buat pesanan.',
      en:'Pick your favorite item, tap the (+) button to add it to your cart, then open the cart and tap "Checkout". Fill in your delivery details, choose a payment method, and place your order.'}},
  {q:{id:'Metode pembayaran apa saja yang tersedia?', en:'What payment methods are available?'},
   a:{id:'Kami menerima COD (bayar di tempat), transfer bank BRI, Virtual Account BRI, dan QRIS yang berlaku untuk semua e-wallet seperti GoPay, OVO, DANA, dan ShopeePay.',
      en:'We accept COD (cash on delivery), BRI bank transfer, BRI Virtual Account, and QRIS which works with e-wallets like GoPay, OVO, DANA, and ShopeePay.'}},
  {q:{id:'Apakah ada gratis ongkos kirim?', en:'Is there free shipping?'},
   a:{id:'Ya! Pemesanan dengan subtotal minimal Rp 50.000 mendapatkan gratis ongkos kirim ke seluruh Indonesia.',
      en:'Yes! Orders with a subtotal of at least Rp 50,000 get free shipping anywhere in Indonesia.'}},
  {q:{id:'Berapa lama waktu pengiriman pesanan?', en:'How long does delivery take?'},
   a:{id:'Untuk area dalam kota, pesanan biasanya diantar di hari yang sama (same day delivery). Untuk luar kota, estimasi 2-4 hari kerja tergantung ekspedisi.',
      en:'Within the city, orders are usually delivered the same day. For other cities, delivery takes about 2-4 business days depending on the courier.'}},
  {q:{id:'Bagaimana cara mengganti kata sandi akun saya?', en:'How do I change my account password?'},
   a:{id:'Masuk ke akun kamu, buka menu "Profil Saya" dari ikon akun di pojok kanan atas, lalu isi form "Ganti Kata Sandi" di halaman tersebut.',
      en:'Log in to your account, open "My Profile" from the account icon in the top-right corner, then fill in the "Change Password" form on that page.'}},
  {q:{id:'Apakah saya bisa membatalkan atau menukar pesanan?', en:'Can I cancel or exchange an order?'},
   a:{id:'Pembatalan dapat dilakukan sebelum pesanan diproses dengan menghubungi kami via WhatsApp di 0882-1574-8207. Untuk penukaran produk yang salah kirim atau rusak, kami akan proses penggantian tanpa biaya tambahan.',
      en:'You can cancel before your order is processed by contacting us on WhatsApp at 0882-1574-8207. For wrong or damaged items, we will arrange a replacement at no extra cost.'}},
  {q:{id:'Dari mana asal biji kopi yang digunakan?', en:'Where do the coffee beans come from?'},
   a:{id:'Kami menggunakan biji kopi Arabika dan Robusta pilihan dari petani lokal Indonesia, disangrai secara artisan mengikuti resep warisan Mbah Wali.',
      en:'We use selected Arabica and Robusta beans from local Indonesian farmers, artisan-roasted following Mbah Wali\'s heritage recipe.'}},
];

function renderFAQ() {
  const el = $('#faqList');
  if (!el) return;
  el.innerHTML = FAQ_DATA.map((f, i) => `
    <div class="bg-white rounded-xl shadow-sm overflow-hidden">
      <button onclick="toggleFaq(${i})" class="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left">
        <span class="text-sm font-semibold text-gray-800 faq-q" data-i18n-faq-q="${i}">${T('lang')==='en' ? f.q.en : f.q.id}</span>
        <i class="fas fa-chevron-down text-xs text-gray-400 transition-transform faq-icon" id="faqIcon${i}"></i>
      </button>
      <div class="hidden px-4 pb-4 text-sm text-gray-500 leading-relaxed faq-a" id="faqAns${i}" data-i18n-faq-a="${i}">${T('lang')==='en' ? f.a.en : f.a.id}</div>
    </div>
  `).join('');
}

function toggleFaq(i) {
  const ans = $(`#faqAns${i}`);
  const icon = $(`#faqIcon${i}`);
  const isOpen = !ans.classList.contains('hidden');
  ans.classList.toggle('hidden', isOpen);
  icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
}

/* ==========================================
   BAHASA (ID / EN)
   ========================================== */
const TRANSLATIONS = {
  navWishlist: {id:'Wishlist', en:'Wishlist'},
  footerBrand: {id:'Kopi Mbah Wali', en:'Kopi Mbah Wali'},
  footerDesc: {id:'Menyajikan kopi premium dari biji pilihan dengan cita rasa terbaik untuk menemani hari-harimu, mengikuti resep warisan Mbah Wali.', en:'Serving premium coffee from selected beans with the best flavor to accompany your day, following Mbah Wali\'s heritage recipe.'},
  footerMenu: {id:'Menu', en:'Menu'},
  footerHelp: {id:'Bantuan', en:'Help'},
  footerHistory: {id:'Sejarah Kami', en:'Our History'},
  backToHome: {id:'Kembali ke Beranda', en:'Back to Home'},
  footerFaq: {id:'Tanya Jawab (FAQ)', en:'FAQ'},
  footerContact: {id:'Hubungi Kami', en:'Contact Us'},
  footerProfile: {id:'Profil Saya', en:'My Profile'},
  footerFollow: {id:'Ikuti Kami', en:'Follow Us'},
  footerRights: {id:'Seluruh hak cipta dilindungi.', en:'All rights reserved.'},
  historyBadge: {id:'SEJARAH KAMI', en:'OUR HISTORY'},
  historyTitle: {id:'Sejarah Kopi Mbah Wali', en:'The History of Kopi Mbah Wali'},
  historyP1: {id:'Kopi Mbah Wali berawal dari warung kopi kecil di pinggir desa yang dirintis oleh Mbah Wali pada tahun 1978. Dengan resep racikan turun-temurun dan biji kopi lokal pilihan, warung sederhana ini menjadi tempat singgah favorit warga sekitar untuk menikmati secangkir kopi hangat sambil berbincang.', en:'Kopi Mbah Wali began as a small coffee stall on the edge of a village, started by Mbah Wali in 1978. With a recipe passed down through generations and selected local coffee beans, this humble stall became a favorite gathering spot for locals to enjoy a warm cup of coffee while chatting.'},
  historyP2: {id:'Seiring waktu, cucu Mbah Wali melanjutkan warisan ini dan mengembangkannya menjadi coffee shop modern tanpa meninggalkan cita rasa otentik yang menjadi ciri khasnya. Setiap menu yang kami sajikan tetap menggunakan filosofi asli: kopi berkualitas, disangrai dengan sabar, dan disajikan dengan tulus.', en:'Over time, Mbah Wali\'s grandchild continued this legacy and grew it into a modern coffee shop without losing the authentic flavor that made it special. Every menu we serve still follows the original philosophy: quality coffee, patiently roasted, and served sincerely.'},
  historyP3: {id:'Kini, Kopi Mbah Wali hadir secara online agar siapa pun bisa menikmati kehangatan dan cerita di balik setiap cangkirnya, di mana pun kamu berada.', en:'Today, Kopi Mbah Wali is available online so anyone can enjoy the warmth and story behind every cup, wherever you are.'},
  emptyProduct: {id:'Produk tidak ditemukan', en:'No products found'},
  faqBadge: {id:'FAQ', en:'FAQ'},
  faqTitle: {id:'Tanya Jawab Seputar Kopi Mbah Wali', en:'Frequently Asked Questions'},
  faqSubtitle: {id:'Masih ada pertanyaan? Cek jawabannya di bawah, atau hubungi kami langsung lewat WhatsApp.', en:'Still have questions? Check the answers below, or contact us directly on WhatsApp.'},
  menuProfile: {id:'Profil Saya', en:'My Profile'},
  menuAdmin: {id:'Dashboard Admin', en:'Admin Dashboard'},
  menuLogout: {id:'Keluar', en:'Log Out'},
  backToMenu: {id:'Kembali ke Menu', en:'Back to Menu'},
  profileTitle: {id:'Profil Saya', en:'My Profile'},
  profileGuardMsg: {id:'Silakan masuk terlebih dahulu untuk melihat profil kamu.', en:'Please log in first to view your profile.'},
  profileGuardBtn: {id:'Masuk Sekarang', en:'Log In Now'},
  profileTotalOrders: {id:'Total Pesanan', en:'Total Orders'},
  profileTotalSpent: {id:'Total Belanja', en:'Total Spent'},
  profileEditTitle: {id:'Edit Data Diri', en:'Edit Profile Info'},
  labelName: {id:'Nama Lengkap', en:'Full Name'},
  labelPhone: {id:'No. Telepon', en:'Phone Number'},
  labelAddress: {id:'Alamat', en:'Address'},
  saveChanges: {id:'Simpan Perubahan', en:'Save Changes'},
  profilePassTitle: {id:'Ganti Kata Sandi', en:'Change Password'},
  labelNewPass: {id:'Kata Sandi Baru', en:'New Password'},
  labelConfirmPass: {id:'Konfirmasi Kata Sandi', en:'Confirm Password'},
  changePassBtn: {id:'Ubah Kata Sandi', en:'Update Password'},
  profileOrderHistory: {id:'Riwayat Pembelian', en:'Order History'},
  profileNoOrders: {id:'Belum ada pesanan', en:'No orders yet'},
  toastProfileSaved: {id:'Profil berhasil diperbarui', en:'Profile updated successfully'},
  toastPassTooShort: {id:'Kata sandi minimal 6 karakter', en:'Password must be at least 6 characters'},
  toastPassMismatch: {id:'Konfirmasi kata sandi tidak cocok', en:'Password confirmation does not match'},
  toastPassChanged: {id:'Kata sandi berhasil diubah', en:'Password changed successfully'},
  promo1Badge: {id:'PROMO SPESIAL', en:'SPECIAL PROMO'},
  promo1Title: {id:'Diskon 50%<br>Pelanggan Baru', en:'50% Off<br>For New Customers'},
  ctaOrder: {id:'Pesan Sekarang', en:'Order Now'},
  promo2Badge: {id:'GRATIS ONGKIR', en:'FREE SHIPPING'},
  promo2Title: {id:'Free Delivery<br>Seluruh Indonesia', en:'Free Delivery<br>All Over Indonesia'},
  ctaViewMenu: {id:'Lihat Menu', en:'View Menu'},
  promo3Badge: {id:'BUY 2 GET 1', en:'BUY 2 GET 1'},
  promo3Title: {id:'Beli 2 Gratis 1<br>Semua Menu', en:'Buy 2 Get 1 Free<br>All Menu Items'},
  ctaGetPromo: {id:'Ambil Promo', en:'Claim Promo'},
  featFreeShip: {id:'Gratis Ongkir', en:'Free Shipping'},
  featFreeShipSub: {id:'Min. Rp 50rb', en:'Min. Rp 50k'},
  featSecure: {id:'100% Aman', en:'100% Secure'},
  featSecureSub: {id:'Pembayaran terjamin', en:'Guaranteed payment'},
  featPremium: {id:'Premium Grade', en:'Premium Grade'},
  featPremiumSub: {id:'Biji kopi pilihan', en:'Selected coffee beans'},
  featSameDay: {id:'Same Day', en:'Same Day'},
  featSameDaySub: {id:'Antar di hari yang sama', en:'Delivered the same day'},
  aboutBadge: {id:'TENTANG KAMI', en:'ABOUT US'},
  aboutTitle: {id:'Diseduh dengan Cinta, Disajikan dengan Bangga', en:'Brewed with Love, Served with Pride'},
  aboutDesc: {id:'Kopi Mbah Wali menyajikan kopi dari biji pilihan yang dipanggang secara artisan, mengikuti resep warisan Mbah Wali. Setiap cangkir dibuat oleh barista berpengalaman untuk memastikan rasa yang konsisten dan berkualitas — mulai dari espresso klasik hingga kreasi kekinian favoritmu.', en:'Kopi Mbah Wali serves coffee from selected beans, artisan-roasted following Mbah Wali\'s heritage recipe. Every cup is made by experienced baristas to ensure consistent, quality flavor — from classic espresso to your favorite modern creations.'},
  aboutStat1: {id:'Menu Pilihan', en:'Menu Items'},
  aboutStat2: {id:'Pelanggan Puas', en:'Happy Customers'},
  aboutStat3: {id:'Rating Rata-rata', en:'Average Rating'},
  chatWa: {id:'Chat via WhatsApp', en:'Chat via WhatsApp'},
  sectionTitleDefault: {id:'Menu Terpopuler', en:'Most Popular Menu'},
  menuWord: {id:'Menu', en:'Menu'},
  wishlistTitle: {id:'Wishlist Saya', en:'My Wishlist'},
  sortPopular: {id:'Terpopuler', en:'Most Popular'},
  sortPriceAsc: {id:'Harga Terendah', en:'Lowest Price'},
  sortPriceDesc: {id:'Harga Tertinggi', en:'Highest Price'},
  sortRating: {id:'Rating Tertinggi', en:'Highest Rating'},
  sortNewest: {id:'Terbaru', en:'Newest'},
  checkoutTitle: {id:'Checkout', en:'Checkout'},
  shippingInfoTitle: {id:'Informasi Pengiriman', en:'Shipping Information'},
  paymentMethodTitle: {id:'Metode Pembayaran *', en:'Payment Method *'},
  orderSummaryTitle: {id:'Ringkasan Pesanan', en:'Order Summary'},
  adminDashTitle: {id:'Dashboard Admin', en:'Admin Dashboard'},
  adTotalProduct: {id:'Total Produk', en:'Total Products'},
  adTotalOrder: {id:'Total Pesanan', en:'Total Orders'},
  adRevenue: {id:'Pendapatan', en:'Revenue'},
  adAvgRating: {id:'Rating Rata-rata', en:'Average Rating'},
  adManageProduct: {id:'Kelola Produk', en:'Manage Products'},
  adOrderHistory: {id:'Riwayat Pesanan', en:'Order History'},
  cartTitle: {id:'Keranjang Belanja', en:'Shopping Cart'},
  cartEmpty: {id:'Keranjang masih kosong', en:'Your cart is empty'},
  startShopping: {id:'Mulai Belanja', en:'Start Shopping'},
  tabLoginLabel: {id:'Masuk', en:'Log In'},
  tabRegisterLabel: {id:'Daftar', en:'Register'},
  authSubtitleLogin: {id:'Masuk ke akun kamu', en:'Log in to your account'},
  authSubtitleRegister: {id:'Buat akun baru', en:'Create a new account'},
  mobHome: {id:'Beranda', en:'Home'},
  mobCategory: {id:'Kategori', en:'Category'},
  mobCart: {id:'Keranjang', en:'Cart'},
  mobAccount: {id:'Akun', en:'Account'},
};

function T(key) {
  if (key === 'lang') return state.lang;
  const entry = TRANSLATIONS[key];
  if (!entry) return '';
  return entry[state.lang] || entry.id || '';
}

function applyLang() {
  $$('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const txt = T(key);
    if (txt) el.innerHTML = txt;
  });
  $('#langLabel').textContent = state.lang === 'id' ? 'ID' : 'EN';
  document.documentElement.lang = state.lang;
  // Konten dinamis yang perlu di-refresh
  renderFAQ();
  if (state.currentPage === 'home') {
    const catObj = CATEGORIES.find(c => c.id === state.category);
    $('#sectionTitle').textContent = state.category === 'all' ? T('sectionTitleDefault') : `${T('menuWord')} ${catObj.name}`;
  }
  if ($('#cartSidebar').classList.contains('sidebar-open')) renderCartItems();
  if (state.currentPage === 'profile') renderProfile();
}

function toggleLang() {
  state.lang = state.lang === 'id' ? 'en' : 'id';
  localStorage.setItem('kmw-lang', state.lang);
  applyLang();
  toast(state.lang === 'id' ? 'Bahasa diubah ke Indonesia' : 'Language switched to English', 'info');
}

/* ==========================================
   MATA UANG (RUPIAH / DOLAR)
   ========================================== */
function toggleCurrency() {
  state.currency = state.currency === 'idr' ? 'usd' : 'idr';
  localStorage.setItem('kmw-currency', state.currency);
  updateCurrencyLabel();
  refreshAllPrices();
  toast(state.currency === 'idr' ? 'Mata uang diubah ke Rupiah' : 'Currency switched to US Dollar', 'info');
}

function updateCurrencyLabel() {
  const label = $('#currencyLabel');
  if (label) label.textContent = state.currency === 'idr' ? 'IDR' : 'USD';
}

function refreshAllPrices() {
  // Refresh semua tampilan yang mengandung harga sesuai halaman yang sedang aktif
  applyFilters();
  updateCartUI();
  if ($('#cartSidebar').classList.contains('sidebar-open')) renderCartItems();
  if (state.currentPage === 'checkout') updateCheckoutTotals();
  if (state.currentPage === 'admin') renderAdmin();
  if (state.currentPage === 'profile') renderProfile();
  const modal = $('#productModal');
  if (modal && !modal.classList.contains('hidden') && state.openProductId) openProduct(state.openProductId);
}

/* ==========================================
   BANNER CAROUSEL
   ========================================== */
let bannerIdx = 0;
const bannerCount = 3;
let bannerInterval;

function initBanner() {
  const dots = $('#bannerDots');
  dots.innerHTML = Array.from({length: bannerCount}, (_, i) =>
    `<button class="banner-dot h-2 rounded-full transition-all duration-300 ${i === 0 ? 'active w-6 bg-white' : 'w-2 bg-white/50'}" onclick="goToBanner(${i})"></button>`
  ).join('');
  startBannerAutoplay();
}

function goToBanner(idx) {
  bannerIdx = idx;
  $('#bannerTrack').style.transform = `translateX(-${idx * 100}%)`;
  $$('.banner-dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
    d.style.width = i === idx ? '24px' : '8px';
    d.style.background = i === idx ? '#fff' : 'rgba(255,255,255,.5)';
  });
  resetBannerAutoplay();
}

function nextBanner() { goToBanner((bannerIdx + 1) % bannerCount); }
function startBannerAutoplay() { bannerInterval = setInterval(nextBanner, 5000); }
function resetBannerAutoplay() { clearInterval(bannerInterval); startBannerAutoplay(); }

/* ==========================================
   INISIALISASI
   ========================================== */
function init() {
  renderCatBar();
  applyFilters();
  updateCartUI();
  updateUserUI();
  initBanner();
  applyLang();
  updateCurrencyLabel();
  navigate('home');
}

// Touch swipe untuk banner
let touchStartX = 0;
document.addEventListener('DOMContentLoaded', () => {
  const track = $('#bannerTrack');
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, {passive: true});
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToBanner(Math.min(bannerIdx + 1, bannerCount - 1));
      else goToBanner(Math.max(bannerIdx - 1, 0));
    }
  }, {passive: true});
});

init();
