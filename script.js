// Полная база данных тортов
const cakesData = [
    { name: "Вуппи-Пай", price: 7000, image: "https://daricakes.sirv.com/daricakes/3c6a3787-173a-49ad-95b7-f8958e0d2c47.jpeg", sostav: "Шоколадные мягкие коржи с нежным крем-чизом. Лёгкий, в меру сладкий и очень воздушный десерт.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, молоко, какао, растительное масло, разрыхлитель, творожный сыр, сливки 33%, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 340 | Б — 5 г | Ж — 21 г | У — 33 г" },
    { name: "Красный бархат", price: 7000, image: "https://daricakes.sirv.com/daricakes/971c6abb-9420-4268-b7b8-6bb07cc30247.jpeg", sostav: "Нежные бархатные коржи с лёгким шоколадным вкусом и крем-чизом.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, кефир, растительное масло, какао, краситель, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 350 | Б — 5 г | Ж — 22 г | У — 34 г" },
    { name: "Шоколадный", price: 7000, image: "https://daricakes.sirv.com/daricakes/1ed4e343-286f-4c86-92e8-8c1ef3ac324b.jpeg   ", sostav: "Насыщенные шоколадные коржи с нежным крем-чизом.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, молоко, какао, растительное масло, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 360 | Б — 6 г | Ж — 22 г | У — 35 г" },
    { name: "Ванильный", price: 6500, image: "https://daricakes.sirv.com/daricakes/7ec25edd-63cb-49c9-a741-e436dbd24785.jpeg", sostav: "Классические ванильные коржи с нежным крем-чизом.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, молоко, сливочное масло, ваниль, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 330 | Б — 5 г | Ж — 20 г | У — 32 г" },
    { name: "Шоко-банан", price: 6500, image: "https://daricakes.sirv.com/daricakes/49240c8f-12a5-41c5-8b72-9e2bb6e13c58.jpeg", sostav: "\n" +
            "Шоколадные коржи, банановая начинка и крем-чиз.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, молоко, какао, банан, растительное масло, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 345 | Б — 5 г | Ж — 20 г | У — 36 г" },
    { name: "Медовый", price: 6500, image: "https://daricakes.sirv.com/daricakes/2780f11b-b846-4d04-a6c9-5a26c2ee686a.jpeg", sostav: "Тонкие медовые коржи с нежным кремом.\n" +
            "\n" +
            "Состав: мёд, сахар, яйца, сливочное масло, мука, сода, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 370 | Б — 5 г | Ж — 20 г | У — 42 г" },
    { name: "Молочная девочка", price: 7000, image: "https://daricakes.sirv.com/daricakes/ba0ebe94-8e4e-483d-b48f-a216913f101c.jpeg", sostav: "Тонкие коржи на сгущённом молоке с воздушным кремом.\n" +
            "\n" +
            "Состав: сгущённое молоко, яйца, мука, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 355 | Б — 6 г | Ж — 19 г | У — 40 г" },
    { name: "Орео", price: 7500, image: "https://daricakes.sirv.com/daricakes/81cfbb3b-badc-453f-9e8d-b356351180f8.jpeg ", sostav: "Шоколадные коржи с крем-чизом и кусочками Oreo.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, какао, творожный сыр, сливки, сахарная пудра, печенье Oreo.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 390 | Б — 5 г | Ж — 24 г | У — 38 г" },
    { name: "Тарталетка BANOFFEE PIE", price: 450, image: "https://daricakes.sirv.com/daricakes/c3144be8-140a-4144-9ee2-02d52e0a791f.jpeg", sostav: "450 тг/шт\n" +
            "\n" +
            "Хрустящая песочная тарталетка с нежной карамелью, спелым бананом и воздушными сливками. Идеальное сочетание сладости, лёгкости и насыщенного вкуса.\n" +
            "\n" +
            "Состав: песочное тесто (мука, сливочное масло, сахар, яйцо), варёная сгущёнка, банан, сливки 33%, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 380\n" +
            "Белки — 4 г\n" +
            "Жиры — 22 г\n" +
            "Углеводы — 42 г\n" +
            "\n" +
            "Вес 1 шт: ~55–65 г" },
    { name: "Мадлены", price: 150, image: "https://daricakes.sirv.com/daricakes/70db27b1-1701-42af-befb-91bab234e9ce.jpeg ", sostav: "150 тг/шт\n" +
            "\n" +
            "Нежное французское бисквитное печенье с мягкой воздушной текстурой и лёгким сливочным вкусом.\n" +
            "\n" +
            "✨ Вкусы:\n" +
            "* Ванильные\n" +
            "* ⁠Банановый\n" +
            "* Шоколадные\n" +
            "* С маком\n" +
            "* Шоко-банановые\n" +
            "\n" +
            "Состав: яйца, сахар, мука, сливочное масло, разрыхлитель, ваниль.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "Ккал — 420\n" +
            "Белки — 6 г\n" +
            "Жиры — 21 г\n" +
            "Углеводы — 48 г\n" +
            "\n" +
            "Стоимость наборов:\n" +
            "\n" +
            "6 шт — 900 тг\n" +
            "\n" +
            "9 шт — 1350 тг\n" +
            "\n" +
            "12 шт — 1800 тг\n" +
            "\n" +
            "15 шт — 2250 тг\n" +
            "\n" +
            "18 шт — 2700 тг" },
    { name: "5 капкейков + Бенто-торт (s)", price: 6500, image: "https://daricakes.sirv.com/daricakes/aaadc14c-9fa6-4ff5-b667-ddac7298a2e6.jpeg", sostav: "Идеальный набор для небольшого праздника, подарка или уютного чаепития 💛\n" +
            "\n" +
            "🎂 ВАНИЛЬНЫЙ БЕНТО-ТОРТ (10 см, S)\n" +
            "Нежный ванильный бисквит с воздушным крем-чизом.\n" +
            "\n" +
            "🧁 5 КАПКЕЙКОВ\n" +
            "Нежные бисквиты с крем-чиз шапочкой.\n" +
            "\n" +
            "🍰 Состав:\n" +
            "мука, сахар, яйца, молоко, сливочное масло, ваниль, разрыхлитель, творожный сыр, сливки 33%, сахарная пудра.\n" +
            "\n" +
            "📊 КБЖУ на 100 г:\n" +
            "Ккал — 330\n" +
            "Белки — 5 г\n" +
            "Жиры — 20 г\n" +
            "Углеводы — 32 г\n" +
            "\n" +
            "⚖️ Общий вес набора: ~700–900 г" },
    { name: "Меренговый рулет", price: 5000, image: "https://daricakes.sirv.com/daricakes/889b1ddf-a60b-412c-ab1d-20ba28de77e8.jpeg ", sostav: " Начинка с ягодами — 6000 тг/кг\n" +
            "\n" +
            "Лёгкий воздушный десерт на основе хрустящей меренги с нежным кремом и ягодной начинкой. Снаружи хрустящий, внутри мягкий и тающий во рту.\n" +
            "\n" +
            "🍰 Состав:\n" +
            "белки, сахарная пудра, кукурузный крахмал, лимонный сок, сливки 33%, творожный сыр, сахарная пудра, ягоды (клубника, малина, черника или микс).\n" +
            "\n" +
            "📊 КБЖУ на 100 г:\n" +
            "Ккал — 310\n" +
            "Белки — 4 г\n" +
            "Жиры — 18 г\n" +
            "Углеводы — 34 г\n" +
            "\n" +
            "⚖️ Вес:\n" +
            "1 рулет — ~700–1000 г (в зависимости от начинки)\n" +
            "\n" +
            "✨ Важно:\n" +
            "Ягодная начинка добавляет стоимость и делает вкус более свежим и насыщенным." },
    { name: "Бенто-торты", price: 1900, image: "https://daricakes.sirv.com/daricakes/2afa6e3d-4edf-4c2c-8fcd-100ee618534f.jpeg", sostav: "S — 10 см | 300–400 г | 1–2 человека\n" +
            "\n" +
            "M — 12 см | 500–700 г | 2–4 человека\n" +
            "\n" +
            "🤍 ВАНИЛЬНЫЙ\n" +
            "\n" +
            "Нежный ванильный бисквит с воздушным крем-чизом.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, молоко, сливочное масло, ваниль, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "330 ккал | Б 5 г | Ж 20 г | У 32 г\n" +
            "\n" +
            "S — 3000 тг\n" +
            "M — 4000 тг\n" +
            "\n" +
            "🍫 ШОКОЛАДНЫЙ\n" +
            "\n" +
            "Насыщенный шоколадный бисквит с шоколадным кремом.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, молоко, какао, растительное масло, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "360 ккал | Б 6 г | Ж 22 г | У 35 г\n" +
            "\n" +
            "S — 3500 тг\n" +
            "M — 4500 тг\n" +
            "\n" +
            "🥛 МОЛОЧНАЯ ДЕВОЧКА\n" +
            "\n" +
            "Тонкие коржи на сгущённом молоке с нежным крем-чизом.\n" +
            "\n" +
            "Состав: сгущённое молоко, яйца, мука, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "355 ккал | Б 6 г | Ж 19 г | У 40 г\n" +
            "\n" +
            "S — 3500 тг\n" +
            "M — 4500 тг\n" +
            "\n" +
            "🍌 ШОКО-БАНАН\n" +
            "\n" +
            "Шоколадный бисквит с банановой начинкой и кремом.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, молоко, какао, банан, растительное масло, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "345 ккал | Б 5 г | Ж 20 г | У 36 г\n" +
            "\n" +
            "S — 3500 тг\n" +
            "M — 4000 тг\n" +
            "\n" +
            "❤️ КРАСНЫЙ БАРХАТ\n" +
            "\n" +
            "Бархатные красные коржи с крем-чизом.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, кефир, растительное масло, какао, краситель, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "350 ккал | Б 5 г | Ж 22 г | У 34 г\n" +
            "\n" +
            "S — 3500 тг\n" +
            "M — 4500 тг\n" +
            "\n" +
            "🥜 СНИКЕРС\n" +
            "\n" +
            "Шоколадные коржи, карамель, арахис и крем-чиз.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, какао, творожный сыр, сливки, арахис, карамель.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "410 ккал | Б 7 г | Ж 27 г | У 36 г\n" +
            "\n" +
            "S — 3500 тг\n" +
            "M — 5000 тг\n" +
            "\n" +
            "🎂 ВУПИ ПАЙ\n" +
            "\n" +
            "Мягкие шоколадные коржи с нежным крем-чизом.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, молоко, какао, растительное масло, разрыхлитель, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "340 ккал | Б 5 г | Ж 21 г | У 33 г\n" +
            "\n" +
            "S — 3500 тг\n" +
            "M — 4500 тг\n" +
            "\n" +
            "🍯 МЕДОВЫЙ\n" +
            "\n" +
            "Ароматные медовые коржи с нежным кремом.\n" +
            "\n" +
            "Состав: мёд, сахар, яйца, сливочное масло, мука, сода, творожный сыр, сливки, сахарная пудра.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "370 ккал | Б 5 г | Ж 20 г | У 42 г\n" +
            "\n" +
            "S — 3000 тг\n" +
            "M — 4000 тг\n" +
            "\n" +
            "🍪 ОРЕО\n" +
            "\n" +
            "Шоколадные коржи с крем-чизом и кусочками Oreo.\n" +
            "\n" +
            "Состав: мука, сахар, яйца, какао, творожный сыр, сливки, сахарная пудра, печенье Oreo.\n" +
            "\n" +
            "КБЖУ на 100 г:\n" +
            "390 ккал | Б 5 г | Ж 24 г | У 38 г\n" +
            "\n" +
            "S — 4000 тг\n" +
            "M — 5000 тг" }
];

const row1Data = cakesData.slice(0, 8);
const row2Data = cakesData.slice(8);

let row1Page = 1;
let row2Page = 1;
const itemsPerRowPage = 3;

let favorites = [];
let cart = [];
let currentOpenedModalIndex = null;

function renderRow(rowNum) {
    const container = document.getElementById(`row${rowNum}Container`);
    const indicator = document.getElementById(`row${rowNum}Indicator`);
    if (!container || !indicator) return;

    container.innerHTML = "";
    const data = (rowNum === 1) ? row1Data : row2Data;
    const currentPage = (rowNum === 1) ? row1Page : row2Page;

    const startIndex = (currentPage - 1) * itemsPerRowPage;
    const pageItems = data.slice(startIndex, startIndex + itemsPerRowPage);

    pageItems.forEach((cake, localIndex) => {
        const globalIndex = (rowNum === 1) ? startIndex + localIndex : 8 + startIndex + localIndex;
        const isLiked = favorites.includes(globalIndex) ? 'liked' : '';

        const card = document.createElement('div');
        card.className = 'cake-card';
        card.setAttribute('onclick', `openCakeModal(${globalIndex})`);

        card.innerHTML = `
            <button class="fav-card-btn ${isLiked}" onclick="event.stopPropagation(); toggleFavorite(${globalIndex}, this)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#654e3d" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
            <img src="${cake.image}" alt="${cake.name}">
            <h3>${cake.name}</h3>
            <p>${cake.price} ₸</p>
            <button class="add-btn" onclick="event.stopPropagation(); openCakeModal(${globalIndex})">О ТОВАРЕ</button>
        `;
        container.appendChild(card);
    });

    const totalPages = Math.ceil(data.length / itemsPerRowPage);
    indicator.innerText = `${currentPage} / ${totalPages}`;
    document.getElementById(`row${rowNum}Prev`).disabled = currentPage === 1;
    document.getElementById(`row${rowNum}Next`).disabled = currentPage === totalPages;
}

function changeRowPage(rowNum, direction) {
    const data = (rowNum === 1) ? row1Data : row2Data;
    const totalPages = Math.ceil(data.length / itemsPerRowPage);

    if (rowNum === 1) {
        row1Page = Math.max(1, Math.min(row1Page + direction, totalPages));
    } else {
        row2Page = Math.max(1, Math.min(row2Page + direction, totalPages));
    }
    renderRow(rowNum);
}

function toggleCart() { document.getElementById('cartDrawer').classList.toggle('active'); }

function toggleFavDrawer() {
    document.getElementById('favDrawer').classList.toggle('active');
    if (document.getElementById('favDrawer').classList.contains('active')) updateFavUI();
}

function toggleFavorite(globalIndex, element) {
    const favIndex = favorites.indexOf(globalIndex);
    if (favIndex === -1) {
        favorites.push(globalIndex);
        if(element) element.classList.add('liked');
    } else {
        favorites.splice(favIndex, 1);
        if(element) element.classList.remove('liked');
    }
    document.getElementById('favBadge').innerText = favorites.length;
    renderRow(1); renderRow(2);
    if (document.getElementById('favDrawer').classList.contains('active')) updateFavUI();
}

function updateFavUI() {
    const container = document.getElementById('favItemsContainer');
    container.innerHTML = favorites.length === 0 ? "<p style='text-align:center; color:#8a7665; margin-top:20px;'>Тут пока ничего нет ♡</p>" : "";

    favorites.forEach((globalIndex) => {
        const cake = cakesData[globalIndex];
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <img src="${cake.image}" class="cart-item-img" alt="${cake.name}">
            <div class="cart-item-info">
                <h4>${cake.name}</h4>
                <p>${cake.price} ₸</p>
                <button class="remove-item-btn" onclick="event.stopPropagation(); toggleFavorite(${globalIndex});">Удалить</button>
            </div>
        `;
        container.appendChild(itemElement);
    });
}

function addToCart(globalIndex) {
    const cake = cakesData[globalIndex];
    const existingItem = cart.find(item => item.index === globalIndex);
    if (existingItem) existingItem.quantity += 1;
    else cart.push({ index: globalIndex, name: cake.name, price: cake.price, quantity: 1, image: cake.image });
    updateCartUI();
}

function removeFromCart(cartIndex) {
    cart.splice(cartIndex, 1);
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cartItemsContainer');
    container.innerHTML = "";
    let totalItemsCount = 0;
    let totalSum = 0;

    cart.forEach((item, index) => {
        totalItemsCount += item.quantity;
        totalSum += item.price * item.quantity;
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <img src="${item.image}" class="cart-item-img" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price} ₸ × ${item.quantity}</p>
                <button class="remove-item-btn" onclick="removeFromCart(${index})">Удалить</button>
            </div>
        `;
        container.appendChild(itemElement);
    });
    document.getElementById('cartBadge').innerText = totalItemsCount;
    document.getElementById('cartTotalSum').innerText = `${totalSum} ₸`;
}

function checkoutToInstagram() {
    if (cart.length === 0) { alert("Ваша корзина пуста!"); return; }
    window.open("https://www.instagram.com/daricakes_kaskelen", '_blank');
}

function openCakeModal(globalIndex) {
    const cake = cakesData[globalIndex];
    currentOpenedModalIndex = globalIndex;
    document.getElementById('modalImg').src = cake.image;
    document.getElementById('modalTitle').innerText = cake.name;
    document.getElementById('modalComposition').innerText = cake.sostav;
    document.getElementById('modalPrice').innerText = `${cake.price} ₸`;
    const modal = document.getElementById('cakeModal');
    modal.style.display = 'flex';
    setTimeout(() => { modal.classList.add('show'); }, 10);
}

function closeCakeModal() {
    const modal = document.getElementById('cakeModal');
    modal.classList.remove('show');
    setTimeout(() => { modal.style.display = 'none'; }, 300);
}

document.getElementById('modalAddToCartBtn').onclick = function() {
    addToCart(currentOpenedModalIndex);
    closeCakeModal();
    toggleCart();
};

function openAboutModal() {
    const modal = document.getElementById('aboutModal');
    modal.style.display = 'flex';
    setTimeout(() => { modal.classList.add('show'); }, 10);
}

function closeAboutModal() {
    const modal = document.getElementById('aboutModal');
    modal.classList.remove('show');
    setTimeout(() => { modal.style.display = 'none'; }, 300);
}

window.onload = function() {
    renderRow(1); renderRow(2); updateCartUI();
};