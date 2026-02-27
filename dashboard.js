// dashboard.js – Restaurant dashboard logic

// ===== SAMPLE DATA =====
const LISTINGS = [
    { id: 1, name: 'Margherita Pizza', img: 'rescue_food_card_1772185530115.png', category: 'Pizza', discount: 50, price: 480, qty: 4, seconds: 8134, status: 'Live' },
    { id: 2, name: 'Pasta Arrabbiata', img: 'street_food_banner_1772185562453.png', category: 'Italian', discount: 40, price: 360, qty: 2, seconds: 5400, status: 'Live' },
    { id: 3, name: 'Tiramisu ×2', img: 'dessert_gourmet_1772185579560.png', category: 'Dessert', discount: 45, price: 280, qty: 1, seconds: 1200, status: 'Low Stock' },
];

const ORDERS = [
    { num: '#FF001', item: 'Margherita Pizza', customer: 'Rahul K.', time: 'ASAP', price: '₹240', status: 'confirmed' },
    { num: '#FF002', item: 'Pasta Arrabbiata', customer: 'Sneha M.', time: 'Within 30 mins', price: '₹216', status: 'pending' },
    { num: '#FF003', item: 'Tiramisu ×2', customer: 'Arjun P.', time: 'Within 1 hour', price: '₹154', status: 'picked' },
    { num: '#FF004', item: 'Margherita Pizza', customer: 'Priya S.', time: 'ASAP', price: '₹240', status: 'confirmed' },
];

// ===== LOGIN =====
function doLogin() {
    const email = document.getElementById('loginEmail')?.value.trim();
    const pass = document.getElementById('loginPassword')?.value;
    if (!email || !pass) { alert('Please enter email and password.'); return; }

    const loginBtn = document.querySelector('.login-card .btn');
    if (loginBtn) { loginBtn.textContent = 'Signing in...'; loginBtn.disabled = true; }

    setTimeout(() => {
        document.getElementById('loginScreen').style.display = 'none';
        const dash = document.getElementById('dashboardLayout');
        if (dash) dash.style.display = '';
        renderListings();
        renderOrders();
        initCountdowns();
    }, 900);
}

function doLogout() {
    document.getElementById('dashboardLayout').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
    const loginBtn = document.querySelector('.login-card .btn');
    if (loginBtn) { loginBtn.textContent = 'Sign In'; loginBtn.disabled = false; }
}

// ===== TAB SWITCHING =====
function switchTab(e, tabId) {
    if (e) e.preventDefault();
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));

    const tabEl = document.getElementById(`tab-${tabId}`);
    if (tabEl) tabEl.classList.add('active');

    const link = Array.from(document.querySelectorAll('.sidebar-link')).find(l =>
        l.getAttribute('onclick')?.includes(tabId)
    );
    if (link) link.classList.add('active');

    if (tabId === 'listings') renderListings('listingTableFull');
    if (tabId === 'orders') renderOrders('ordersListFull');
}

// ===== RENDER LISTINGS =====
function renderListings(targetId = 'listingTable') {
    const container = document.getElementById(targetId);
    if (!container) return;

    container.innerHTML = LISTINGS.map(item => {
        const discounted = Math.round(item.price * (1 - item.discount / 100));
        const lowStock = item.qty <= 1;
        return `
      <div class="listing-row">
        <img class="listing-thumb" src="${item.img}" alt="${item.name}" />
        <div>
          <div class="listing-name">${item.name}</div>
          <div class="listing-meta">${item.category} · ₹${discounted} (${item.discount}% off ₹${item.price})</div>
        </div>
        <div class="listing-badge">
          <span class="badge" style="font-size:0.75rem">${item.discount}% OFF</span>
        </div>
        <span class="listing-countdown countdown" data-seconds="${item.seconds}">
          ${formatTime(item.seconds)}
        </span>
        <span class="listing-qty">🍱 ${item.qty} left</span>
        <span class="listing-status" style="${lowStock ? 'background:rgba(255,107,53,0.12);color:var(--orange)' : ''}">
          ${lowStock ? '⚠️ Low Stock' : item.status}
        </span>
      </div>
    `;
    }).join('');
    initCountdowns();
}

// ===== RENDER ORDERS =====
function renderOrders(targetId = 'ordersList') {
    const container = document.getElementById(targetId);
    if (!container) return;

    container.innerHTML = ORDERS.map(o => `
    <div class="order-row">
      <div>
        <div class="order-num">${o.num}</div>
      </div>
      <div>
        <div class="order-item">${o.item}</div>
        <div class="order-customer">👤 ${o.customer}</div>
      </div>
      <div class="order-time">🕐 ${o.time}</div>
      <div class="order-price">${o.price}</div>
      <span class="order-status ${o.status}">${o.status === 'confirmed' ? '✅ Confirmed' :
            o.status === 'pending' ? '⏳ Pending' :
                '📦 Picked Up'
        }</span>
    </div>
  `).join('');
}

function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ===== ADD LISTING =====
function addListing() {
    const name = document.getElementById('itemName')?.value.trim();
    const price = parseInt(document.getElementById('itemPrice')?.value) || 0;
    const discount = parseInt(document.getElementById('itemDiscount')?.value) || 0;
    const qty = parseInt(document.getElementById('itemQty')?.value) || 0;
    const expiryHours = parseInt(document.getElementById('itemExpiry')?.value) || 3;
    const cat = document.getElementById('itemCat')?.value || 'Other';

    if (!name || !price || !discount || !qty) {
        alert('Please fill in all required fields.');
        return;
    }

    LISTINGS.unshift({
        id: Date.now(),
        name, img: 'rescue_food_card_1772185530115.png',
        category: cat, discount, price, qty,
        seconds: expiryHours * 3600,
        status: 'Live'
    });

    openModal('addSuccessModal');

    // Reset form
    ['itemName', 'itemPrice', 'itemDiscount', 'itemQty', 'itemDesc'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    document.getElementById('addFormPreview').style.display = 'none';
}

// ===== PRICE PREVIEW =====
['itemPrice', 'itemDiscount'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
        const price = parseInt(document.getElementById('itemPrice')?.value) || 0;
        const disc = parseInt(document.getElementById('itemDiscount')?.value) || 0;
        if (price > 0 && disc > 0) {
            const discounted = Math.round(price * (1 - disc / 100));
            const saves = price - discounted;
            document.getElementById('previewPrice').textContent = '₹' + discounted;
            document.getElementById('previewSaves').textContent = '₹' + saves;
            document.getElementById('addFormPreview').style.display = 'block';
        }
    });
});

// ===== IMG UPLOAD PREVIEW =====
function triggerUpload(id) {
    document.getElementById(id)?.click();
}

function previewAddImg(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const wrap = document.querySelector('.add-img-upload');
        if (wrap) {
            wrap.style.backgroundImage = `url(${e.target.result})`;
            wrap.style.backgroundSize = 'cover';
            wrap.style.backgroundPosition = 'center';
            const preview = document.getElementById('addImgPreview');
            if (preview) preview.style.opacity = '0';
        }
    };
    reader.readAsDataURL(file);
}
