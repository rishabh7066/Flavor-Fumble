// savefood.js – Food Waste Reduction Platform – Enhanced

// ===== DEAL DATA (mirrors HTML cards) =====
const DEALS = [
    { id: 1, name: 'Margherita Pizza', restaurant: 'Bella Italia', original: 480, discount: 50, qty: 4, cat: 'pizza' },
    { id: 2, name: 'Night Market Bundle', restaurant: 'Street Spice Co.', original: 650, discount: 60, qty: 7, cat: 'asian' },
    { id: 3, name: 'Lava Cake Set (×2)', restaurant: 'Patisserie Noir', original: 380, discount: 40, qty: 2, cat: 'dessert' },
    { id: 4, name: 'Artisan Burger Combo', restaurant: 'Flame & Bun', original: 520, discount: 55, qty: 5, cat: 'burger' },
    { id: 5, name: 'Chef\'s Tasting Box', restaurant: 'Sakura Kitchen', original: 900, discount: 70, qty: 1, cat: 'asian' },
    { id: 6, name: 'Salmon Dinner Set', restaurant: 'Harbor Grill', original: 750, discount: 35, qty: 3, cat: 'pizza' },
];

// ===== IMPACT COUNTER ANIMATION =====
function animateCounter(el, target, prefix, suffix, duration) {
    let start = 0;
    const step = Math.max(1, target / (duration / 16));
    const timer = setInterval(() => {
        start = Math.min(start + step, target);
        el.textContent = prefix + Math.floor(start).toLocaleString() + suffix;
        if (start >= target) clearInterval(timer);
    }, 16);
}

window.addEventListener('load', () => {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const mealsEl = document.getElementById('mealsCounter');
            const kgEl = document.getElementById('kgCounter');
            const savedEl = document.getElementById('savedCounter');
            if (mealsEl) animateCounter(mealsEl, 247, '', '', 1500);
            if (kgEl) animateCounter(kgEl, 124, '', ' kg', 1500);
            if (savedEl) animateCounter(savedEl, 18600, '₹', '', 2000);
            obs.disconnect();
        });
    }, { threshold: 0.3 });
    const hero = document.querySelector('.savefood-hero');
    if (hero) obs.observe(hero);
});

// ===== BOOKING SYSTEM =====
let currentBookingDeal = null;
let bookingQty = 1;

function bookDeal(btn, itemName) {
    // Find deal data
    const deal = DEALS.find(d => itemName.startsWith(d.name)) || { name: itemName, original: 500, discount: 50, qty: 3 };
    currentBookingDeal = deal;
    bookingQty = 1;

    // Populate modal
    document.getElementById('bookingItemName').textContent = `${deal.name} — ${deal.restaurant || ''}`;

    const discounted = Math.round(deal.original * (1 - deal.discount / 100));
    const saves = deal.original - discounted;

    document.getElementById('bookPriceEach').textContent = `₹${discounted}`;
    document.getElementById('bookSavesEach').textContent = `₹${saves} per item`;
    updateBookingQty(1, deal.qty, discounted);
    openModal('bookingModal');
}

function updateBookingQty(delta, maxQty, priceEach) {
    maxQty = maxQty || (currentBookingDeal?.qty || 5);
    priceEach = priceEach || (currentBookingDeal
        ? Math.round(currentBookingDeal.original * (1 - currentBookingDeal.discount / 100))
        : 300);

    bookingQty = Math.max(1, Math.min(bookingQty + delta, maxQty));
    document.getElementById('bookQtyVal').textContent = bookingQty;
    document.getElementById('bookTotal').textContent = `₹${bookingQty * priceEach}`;

    // Disable/enable stepper buttons
    document.getElementById('qtyMinus').disabled = bookingQty <= 1;
    document.getElementById('qtyPlus').disabled = bookingQty >= maxQty;
}

function confirmBooking() {
    const name = document.getElementById('bookName')?.value.trim();
    const phone = document.getElementById('bookPhone')?.value.trim();
    if (!name || !phone) {
        shakeModal('bookingModal');
        return;
    }

    closeModal('bookingModal');

    const deal = currentBookingDeal || {};
    const discounted = deal.original ? Math.round(deal.original * (1 - deal.discount / 100)) : 300;
    const saved = deal.original ? (deal.original - discounted) * bookingQty : 0;

    // Populate success modal
    document.getElementById('confirmedMeal').textContent = `${deal.name || 'Your meal'} × ${bookingQty}`;
    document.getElementById('confId').textContent = '#FF' + Date.now().toString().slice(-6);
    document.getElementById('confTotal').textContent = `₹${discounted * bookingQty}`;
    document.getElementById('confSaved').textContent = `You saved ₹${saved}! 🎉`;

    openModal('bookSuccessModal');

    // Decrement quantity on the live card
    const cards = document.querySelectorAll('.deal-card');
    cards.forEach(card => {
        if (card.textContent.includes(deal.name || '')) {
            const qtyEl = card.querySelector('.quantity-left');
            if (qtyEl) {
                const rem = Math.max(0, (deal.qty || 0) - bookingQty);
                deal.qty = rem;
                qtyEl.textContent = rem > 0 ? `🍱 ${rem} left` : '🚫 Fully Booked';
                if (rem === 0) card.classList.add('booked');
            }
        }
    });
}

function shakeModal(id) {
    const modal = document.getElementById(id)?.querySelector('.modal');
    if (!modal) return;
    modal.style.animation = 'shake 0.4s ease';
    setTimeout(() => modal.style.animation = '', 450);
}

// ===== FILTERS =====
function applyFilters() {
    const distLimit = parseFloat(document.getElementById('distFilter')?.value) || Infinity;
    const minDisc = parseInt(document.getElementById('discFilter')?.value) || 0;
    const catFilter = document.getElementById('catFilter')?.value || 'all';
    const searchTerm = document.getElementById('searchFilter')?.value.toLowerCase() || '';

    document.querySelectorAll('.deal-card').forEach(card => {
        const dist = parseFloat(card.dataset.dist) || 0;
        const disc = parseInt(card.dataset.disc) || 0;
        const cat = card.dataset.cat || '';
        const text = card.textContent.toLowerCase();
        const show = dist <= distLimit && disc >= minDisc
            && (catFilter === 'all' || cat === catFilter)
            && (!searchTerm || text.includes(searchTerm));
        card.classList.toggle('hidden', !show);
    });
}

// Inject shake keyframe
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}`;
document.head.appendChild(shakeStyle);
