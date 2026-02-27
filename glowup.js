// glowup.js – Community glow-up upload and feed logic

// ===== UPLOAD & POST =====
function postGlowup() {
    const dishName = document.getElementById('dishName')?.value.trim();
    const userName = document.getElementById('userName')?.value.trim();

    if (!dishName || !userName) {
        alert('Please fill in the dish name and your username.');
        return;
    }

    openModal('successModal');

    // Clear form
    ['dishName', 'dishDesc', 'userName'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Reset upload zones
    ['beforeZone', 'afterZone'].forEach(id => {
        const zone = document.getElementById(id);
        if (zone) {
            zone.style.backgroundImage = '';
            zone.classList.remove('has-image');
        }
    });

    ['beforePreview', 'afterPreview'].forEach(id => {
        const prev = document.getElementById(id);
        if (prev) prev.style.opacity = '1';
    });
}

// ===== FILTER GLOWUPS =====
function filterGlowups(btn, cat) {
    // Update active pill
    document.querySelectorAll('.glowup-filters .tag-pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');

    // Show/hide cards
    document.querySelectorAll('.glowup-card').forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// ===== COMMENT MODAL =====
function openCommentModal() {
    openModal('commentModal');
}

function addComment() {
    const input = document.getElementById('newComment');
    const text = input?.value.trim();
    if (!text) return;

    const list = document.querySelector('.comment-list');
    if (list) {
        const item = document.createElement('div');
        item.className = 'comment-item';
        item.innerHTML = `
      <div class="avatar" style="width:32px;height:32px;font-size:0.7rem;background:var(--green)">Me</div>
      <div class="comment-body">
        <span class="comment-user">@you</span>
        <p>${text}</p>
      </div>
    `;
        list.appendChild(item);
        list.scrollTop = list.scrollHeight;
    }
    if (input) input.value = '';
}

// ===== LOAD MORE =====
function loadMoreGlowups() {
    // Simulate loading more — show hidden cards (if any) or show a toast
    const btn = event.target;
    btn.textContent = 'Loading...';
    setTimeout(() => {
        btn.textContent = '✅ All Glow-Ups Loaded!';
        btn.disabled = true;
        btn.style.opacity = '0.6';
    }, 1200);
}
