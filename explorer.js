// explorer.js – Food Explorer filter and search logic

let activeCategory = 'all';

function filterByCategory(btn, cat) {
    activeCategory = cat;
    document.querySelectorAll('.explorer-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterExplorer();
}

function filterExplorer() {
    const search = document.getElementById('explorerSearch')?.value.toLowerCase() || '';
    const sort = document.getElementById('sortBy')?.value || 'rating';

    const cards = Array.from(document.querySelectorAll('.explorer-card'));

    // Sort
    const grid = document.getElementById('explorerGrid');
    const sorted = cards.sort((a, b) => {
        if (sort === 'rating') return (parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating));
        if (sort === 'popular') return (parseInt(b.dataset.popular) - parseInt(a.dataset.popular));
        return 0; // newest – keep original order
    });
    sorted.forEach(card => grid.appendChild(card));

    // Filter
    sorted.forEach(card => {
        const cat = card.dataset.cat || '';
        const text = card.textContent.toLowerCase();
        const catOk = activeCategory === 'all' || cat === activeCategory;
        const searchOk = !search || text.includes(search);
        card.classList.toggle('hidden', !(catOk && searchOk));
    });
}

function loadMore(btn) {
    btn.textContent = 'Loading...';
    setTimeout(() => {
        btn.textContent = '✅ All Dishes Loaded!';
        btn.disabled = true;
        btn.style.opacity = '0.6';
    }, 1000);
}
