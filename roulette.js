// roulette.js – Crave Roulette – Enhanced with hyper-specific combos + recipe system

// ===================== WHEEL SEGMENTS =====================
const WHEEL_SEGMENTS = [
    { label: 'Street Food', emoji: '🌮', color: '#FF6B35' },
    { label: 'Gourmet', emoji: '👑', color: '#C4933F' },
    { label: 'Dessert', emoji: '🍫', color: '#2A9D8F' },
    { label: 'Spicy', emoji: '🌶', color: '#E63946' },
    { label: 'Cold & Fresh', emoji: '🧊', color: '#457B9D' },
    { label: 'Asian Fusion', emoji: '🍜', color: '#6A4C93' },
    { label: 'Comfort Food', emoji: '🍕', color: '#E07A5F' },
    { label: 'Healthy Bite', emoji: '🥗', color: '#3D405B' },
    { label: 'Seafood', emoji: '🐟', color: '#1B4332' },
    { label: 'Fusion', emoji: '🎭', color: '#B5838D' },
];

// ===================== HYPER-SPECIFIC COMBO DATA =====================
const FOOD_TYPES = ['Street Food', 'Gourmet', 'Dessert', 'Comfort Food', 'Healthy Bite', 'Seafood'];
const FLAVORS = ['Spicy 🌶', 'Sweet 🍯', 'Crunchy 🥨', 'Cold & Creamy 🧊', 'Smoky 🔥', 'Tangy 🍋', 'Umami 😮‍💨', 'Cheesy 🧀'];
const CUISINES = ['Mexican 🇲🇽', 'Japanese 🇯🇵', 'Italian 🇮🇹', 'Indian 🇮🇳', 'Thai 🇹🇭', 'French 🇫🇷', 'Korean 🇰🇷', 'Mediterranean 🌿'];
const SITUATIONS = ['Midnight Craving 🌙', 'Date Night 🕯', 'Solo Binge 🛋', 'Post-Gym Refuel 💪', 'Work Lunch 🏢', 'Rainy Day Comfort ☔'];

// ===================== RICH COMBO LIBRARY =====================
const COMBOS = [
    {
        emoji: '🌮',
        foodType: 'Street Food',
        flavor: 'Spicy',
        cuisine: 'Mexican',
        situation: 'Midnight Craving',
        title: 'Spicy Birria Street Tacos',
        subtitle: 'Bold & Fiery · Street Food · Mexican',
        hook: 'Slow-braised beef in chili broth, double-dipped in consommé. Dangerous at midnight.',
        img: 'street_food_banner_1772185562453.png',
        vendor: { name: 'Street Spice Co.', dist: '0.8 km', rating: '4.9', wait: '10 min' },
        recipe: {
            title: 'Quick Birria-Style Tacos',
            time: '25 min',
            diff: 'Medium',
            ingredients: ['300g beef chuck (sliced thin)', '2 dried guajillo chilis', 'Corn tortillas', 'White onion + cilantro', 'Lime wedges', 'Beef broth', 'Mozzarella cheese'],
            steps: [
                'Simmer chilis in broth 10 min, blend into sauce.',
                'Cook beef strips in chili sauce until tender (15 min).',
                'Dip tortillas in broth, fill with beef + cheese.',
                'Grill tortillas crispy on both sides.',
                'Top with diced onion, cilantro, and a squeeze of lime.'
            ]
        }
    },
    {
        emoji: '🍜',
        foodType: 'Street Food',
        flavor: 'Spicy',
        cuisine: 'Japanese',
        situation: 'Midnight Craving',
        title: 'Volcanic Tonkotsu Ramen',
        subtitle: 'Hot & Umami · Street Food · Japanese',
        hook: 'Rich pork bone broth, burnt garlic oil, soft boiled egg. A bowl that hits the soul.',
        img: 'street_food_banner_1772185562453.png',
        vendor: { name: 'Sakura Kitchen', dist: '0.6 km', rating: '5.0', wait: '15 min' },
        recipe: {
            title: 'Quick Tonkotsu-Style Ramen',
            time: '20 min',
            diff: 'Easy',
            ingredients: ['Ramen noodles', 'Pork or chicken broth (rich)', 'Soy sauce + mirin', 'Soft boiled egg (marinated)', 'Nori sheet', 'Green onions', 'Chili oil', 'Garlic (charred)'],
            steps: [
                'Bring broth to boil, add soy sauce and mirin.',
                'Char half a head of garlic under broiler 5 min.',
                'Cook noodles per package, drain and portion.',
                'Pour hot broth over noodles.',
                'Top with egg, nori, scallions, and a drizzle of chili oil.'
            ]
        }
    },
    {
        emoji: '👑',
        foodType: 'Gourmet',
        flavor: 'Tangy',
        cuisine: 'Mediterranean',
        situation: 'Date Night',
        title: 'Seared Salmon & Beet Reduction',
        subtitle: 'Elegant & Fresh · Fine Dining · Mediterranean',
        hook: 'Pan-seared salmon fillet atop roasted beet purée with microgreens and lemon foam.',
        img: 'gourmet_dish1_1772185547777.png',
        vendor: { name: 'Harbor Grill', dist: '2.1 km', rating: '4.8', wait: '35 min' },
        recipe: {
            title: 'Pan-Seared Salmon Plate',
            time: '30 min',
            diff: 'Medium',
            ingredients: ['Salmon fillet (skin-on)', '2 roasted beets', 'Heavy cream', 'Butter + olive oil', 'Microgreens', 'Lemon (zest + juice)', 'Salt + white pepper'],
            steps: [
                'Blend roasted beets with a splash of cream until smooth.',
                'Season salmon with salt and white pepper.',
                'Heat oil + butter in skillet, sear salmon skin-side 4 min.',
                'Flip, cook 2 more min. Rest off heat.',
                'Plate beet purée, place salmon on top, garnish microgreens + lemon zest.'
            ]
        }
    },
    {
        emoji: '🍫',
        foodType: 'Dessert',
        flavor: 'Sweet',
        cuisine: 'French',
        situation: 'Solo Binge',
        title: 'Dark Chocolate Lava Cake',
        subtitle: 'Sweet & Decadent · Dessert · French',
        hook: 'Molten bittersweet center, gold leaf crown, raspberry coulis swirl. Pure indulgence.',
        img: 'dessert_gourmet_1772185579560.png',
        vendor: { name: 'Patisserie Noir', dist: '1.5 km', rating: '4.7', wait: '20 min' },
        recipe: {
            title: '15-Minute Lava Cake',
            time: '15 min',
            diff: 'Easy',
            ingredients: ['100g dark chocolate (70%)', '80g butter', '2 eggs + 2 yolks', '60g caster sugar', '2 tbsp flour', 'Pinch of salt', 'Vanilla extract'],
            steps: [
                'Preheat oven to 200°C. Grease 4 ramekins.',
                'Melt chocolate + butter together, let cool 2 min.',
                'Whisk eggs, yolks, and sugar until pale and thick.',
                'Fold chocolate into egg mix, then fold in flour.',
                'Pour into ramekins, bake exactly 12 min. Invert onto plate and serve immediately.'
            ]
        }
    },
    {
        emoji: '🍕',
        foodType: 'Comfort Food',
        flavor: 'Cheesy',
        cuisine: 'Italian',
        situation: 'Rainy Day Comfort',
        title: 'Crispy Margherita Pizza',
        subtitle: 'Cheesy & Crispy · Comfort Food · Italian',
        hook: 'Charred Neapolitan crust, San Marzano tomatoes, buffalo mozzarella, torn basil.',
        img: 'rescue_food_card_1772185530115.png',
        vendor: { name: 'Bella Italia', dist: '1.2 km', rating: '4.8', wait: '25 min' },
        recipe: {
            title: 'Quick Skillet Pizza Margherita',
            time: '20 min',
            diff: 'Easy',
            ingredients: ['Pizza dough (store-bought)', 'Canned San Marzano tomatoes', 'Buffalo mozzarella', 'Fresh basil', 'Olive oil', 'Salt + garlic'],
            steps: [
                'Stretch dough thin on a floured surface.',
                'Crush tomatoes by hand, season with salt and garlic.',
                'Spread sauce over dough, tear mozzarella on top.',
                'Cook in an OILED cast iron skillet on high 4 min, then broil 3 min.',
                'Remove, add fresh basil, drizzle olive oil, slice and serve.'
            ]
        }
    },
    {
        emoji: '🥗',
        foodType: 'Healthy Bite',
        flavor: 'Tangy',
        cuisine: 'Korean',
        situation: 'Post-Gym Refuel',
        title: 'Korean Bibimbap Bowl',
        subtitle: 'Fresh & Balanced · Healthy · Korean',
        hook: 'Warm rice, crisp veggies, gochujang sauce, soft egg. Protein-packed glory.',
        img: 'food_grid_collage_1772185495502.png',
        vendor: { name: 'Seoul Bowl', dist: '1.9 km', rating: '4.7', wait: '18 min' },
        recipe: {
            title: 'Easy Bibimbap Bowl',
            time: '20 min',
            diff: 'Easy',
            ingredients: ['1 cup cooked rice', '1 egg (fried)', 'Spinach, carrots, bean sprouts (blanched)', 'Ground beef or tofu', 'Gochujang paste', 'Sesame oil + seeds', 'Soy sauce'],
            steps: [
                'Cook rice and keep warm.',
                'Sauté ground beef with soy sauce and sesame oil.',
                'Briefly blanch each vegetable separately.',
                'Arrange everything over rice in sections.',
                'Place fried egg in center, dollop gochujang, drizzle sesame oil, mix and eat!'
            ]
        }
    },
    {
        emoji: '🐟',
        foodType: 'Seafood',
        flavor: 'Umami',
        cuisine: 'Japanese',
        situation: 'Date Night',
        title: 'Omakase Sushi Platter',
        subtitle: 'Fresh & Crunchy · Gourmet Seafood · Japanese',
        hook: 'Chef-curated nigiri selection: tuna, salmon, yellowtail, uni. A journey in 8 bites.',
        img: 'food_grid_collage_1772185495502.png',
        vendor: { name: 'Sakura Kitchen', dist: '0.6 km', rating: '5.0', wait: '20 min' },
        recipe: {
            title: 'Simple Salmon Nigiri at Home',
            time: '30 min',
            diff: 'Hard',
            ingredients: ['Sushi-grade salmon (200g)', '2 cups sushi rice', 'Rice vinegar + sugar + salt', 'Wasabi paste', 'Soy sauce for dipping', 'Nori strips (optional)'],
            steps: [
                'Season hot cooked rice with rice vinegar mixture, fold gently.',
                'Slice salmon against the grain, thin 45° angle pieces.',
                'Wet hands, shape rice into oblong pads (about 20g each).',
                'Dab a tiny smear of wasabi on each rice pad.',
                'Drape salmon slice over rice, press gently. Serve with soy sauce.'
            ]
        }
    },
    {
        emoji: '🌶',
        foodType: 'Street Food',
        flavor: 'Spicy',
        cuisine: 'Indian',
        situation: 'Work Lunch',
        title: 'Pani Puri Street Bombs',
        subtitle: 'Tangy & Spicy · Street Food · Indian',
        hook: 'Crisp hollow puris, spicy tamarind water, mashed potato filling. An explosion every bite.',
        img: 'street_food_banner_1772185562453.png',
        vendor: { name: 'Spice Street', dist: '1.1 km', rating: '4.9', wait: '5 min' },
        recipe: {
            title: 'Quick Pani Puri at Home',
            time: '15 min',
            diff: 'Easy',
            ingredients: ['Puri shells (store-bought)', 'Boiled potatoes + chickpeas', 'Tamarind chutney', 'Green chili + mint + cumin powder', 'Chilled water', 'Chaat masala + salt'],
            steps: [
                'Blend mint, green chili, cumin, salt into paste.',
                'Mix with chilled water and tamarind chutney to make pani.',
                'Mash potatoes with chickpeas, chaat masala, and salt.',
                'Make a small hole in each puri, fill with potato mix.',
                'Dunk in pani and eat immediately!'
            ]
        }
    },
];

// ===================== CANVAS WHEEL =====================
const canvas = document.getElementById('rouletteCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let currentAngle = 0;
let isSpinning = false;
let lastCombo = null;

function drawWheel(angle) {
    if (!ctx || !canvas) return;
    const size = canvas.width;
    const cx = size / 2, cy = size / 2;
    const radius = size / 2 - 6;
    const arc = (2 * Math.PI) / WHEEL_SEGMENTS.length;

    ctx.clearRect(0, 0, size, size);

    // Outer ring glow
    ctx.save();
    ctx.shadowColor = 'rgba(255, 183, 3, 0.35)';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(255,183,3,0.25)';
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.restore();

    WHEEL_SEGMENTS.forEach((seg, i) => {
        const startAngle = angle + i * arc;
        const endAngle = startAngle + arc;

        // Segment
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = seg.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Text label
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(startAngle + arc / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.font = `700 ${Math.max(size * 0.033, 11)}px Poppins, sans-serif`;
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 5;
        ctx.fillText(seg.emoji + '  ' + seg.label, radius - 12, 5);
        ctx.restore();
    });

    // Center circle
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 38);
    grad.addColorStop(0, '#FF6B35');
    grad.addColorStop(1, '#1E1E1E');
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, 2 * Math.PI);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,183,3,0.6)';
    ctx.lineWidth = 3;
    ctx.stroke();
}

drawWheel(currentAngle);

// ===================== SPIN LOGIC =====================
function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;

    const spinBtn = document.getElementById('spinBtn');
    if (spinBtn) {
        spinBtn.classList.add('spinning');
        spinBtn.querySelector('.spin-label').textContent = '...';
    }

    const extraSpins = (6 + Math.random() * 6) * 2 * Math.PI;
    const randomStop = Math.random() * 2 * Math.PI;
    const totalRotation = extraSpins + randomStop;

    const duration = 4500 + Math.random() * 2000;
    const startTime = performance.now();
    const startAngle = currentAngle;

    function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        currentAngle = startAngle + totalRotation * eased;
        drawWheel(currentAngle);

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            isSpinning = false;
            if (spinBtn) {
                spinBtn.classList.remove('spinning');
                spinBtn.querySelector('.spin-label').textContent = 'SPIN';
            }
            showResult();
        }
    }
    requestAnimationFrame(animate);
}

// ===================== RESULT LOGIC =====================
function showResult() {
    const combo = COMBOS[Math.floor(Math.random() * COMBOS.length)];
    lastCombo = combo;

    document.getElementById('resultEmoji').textContent = combo.emoji;
    document.getElementById('resultTitle').textContent = combo.title;
    document.getElementById('resultSubtitle').textContent = combo.subtitle;
    document.getElementById('resultHook').textContent = combo.hook;

    const img = document.getElementById('suggestionImg');
    if (img) img.src = combo.img;

    document.getElementById('vendorName').textContent = combo.vendor.name;
    document.getElementById('vendorDist').textContent = combo.vendor.dist + ' away';
    document.getElementById('vendorRating').textContent = '⭐ ' + combo.vendor.rating;
    document.getElementById('vendorWait').textContent = '⏱ ' + combo.vendor.wait;

    // Combo pills
    const tagsEl = document.getElementById('resultTags');
    if (tagsEl) {
        tagsEl.innerHTML = [
            combo.foodType, combo.flavor + ' Flavor', combo.cuisine, combo.situation
        ].map(t => `<span class="tag-pill">${t}</span>`).join('');
    }

    openModal('resultModal');
}

// ===================== RECIPE MODAL =====================
function openRecipeModal() {
    if (!lastCombo) return;
    const r = lastCombo.recipe;

    document.getElementById('recipeTitle').textContent = r.title;
    document.getElementById('recipeTime').textContent = r.time;
    document.getElementById('recipeDiff').textContent = r.diff;

    const ingList = document.getElementById('recipeIngredients');
    ingList.innerHTML = r.ingredients.map(i => `<li>${i}</li>`).join('');

    const stepList = document.getElementById('recipeSteps');
    stepList.innerHTML = r.steps.map((s, i) => `<li><span class="step-num">${i + 1}</span>${s}</li>`).join('');

    closeModal('resultModal');
    openModal('recipeModal');
}

function spinAgain() {
    closeModal('resultModal');
    closeModal('recipeModal');
    setTimeout(spinWheel, 350);
}

function showCombo(emoji, title, subtitle, img) {
    const combo = COMBOS.find(c => c.title === title) || COMBOS[0];
    lastCombo = combo;
    document.getElementById('resultEmoji').textContent = combo.emoji;
    document.getElementById('resultTitle').textContent = combo.title;
    document.getElementById('resultSubtitle').textContent = combo.subtitle;
    document.getElementById('resultHook').textContent = combo.hook;
    const imgEl = document.getElementById('suggestionImg');
    if (imgEl) imgEl.src = combo.img || img;
    document.getElementById('vendorName').textContent = combo.vendor.name;
    document.getElementById('vendorDist').textContent = combo.vendor.dist + ' away';
    document.getElementById('vendorRating').textContent = '⭐ ' + combo.vendor.rating;
    document.getElementById('vendorWait').textContent = '⏱ ' + combo.vendor.wait;
    const tagsEl = document.getElementById('resultTags');
    if (tagsEl) tagsEl.innerHTML = [combo.foodType, combo.flavor + ' Flavor', combo.cuisine, combo.situation]
        .map(t => `<span class="tag-pill">${t}</span>`).join('');
    openModal('resultModal');
}

// ===================== RANDOM COMBO PREVIEW (SLOT MACHINE) =====================
let slotInterval;
const slotFoodEl = document.getElementById('slotFood');
const slotFlavorEl = document.getElementById('slotFlavor');
const slotCuisineEl = document.getElementById('slotCuisine');

function startSlotPreview() {
    if (!slotFoodEl) return;
    slotInterval = setInterval(() => {
        slotFoodEl.textContent = FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)];
        slotFlavorEl.textContent = FLAVORS[Math.floor(Math.random() * FLAVORS.length)];
        slotCuisineEl.textContent = CUISINES[Math.floor(Math.random() * CUISINES.length)];
    }, 80);
}

function stopSlotPreview(combo) {
    clearInterval(slotInterval);
    if (slotFoodEl) slotFoodEl.textContent = combo.foodType;
    if (slotFlavorEl) slotFlavorEl.textContent = combo.flavor + ' Flavor';
    if (slotCuisineEl) slotCuisineEl.textContent = combo.cuisine;
}

// Patch spinWheel to also drive the slot
const _origSpin = spinWheel;
// Already handled: call startSlotPreview at spin start, stopSlotPreview at end.
// We add event override below:
document.getElementById('spinBtn')?.addEventListener('click', () => {
    if (!isSpinning) {
        startSlotPreview();
        setTimeout(() => {
            if (!isSpinning && lastCombo) stopSlotPreview(lastCombo);
        }, 6500);
    }
});

// Canvas click
if (canvas) {
    canvas.addEventListener('click', () => {
        startSlotPreview();
        spinWheel();
        setTimeout(() => { if (lastCombo) stopSlotPreview(lastCombo); }, 6500);
    });
}

// Responsive canvas
function resizeCanvas() {
    if (!canvas) return;
    const container = canvas.parentElement;
    const size = Math.min(container.offsetWidth - 20, 500);
    canvas.width = size;
    canvas.height = size;
    drawWheel(currentAngle);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
