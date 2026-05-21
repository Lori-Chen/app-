const shopsData = [
    {
        id: 1,
        name: '牛马精品私房菜 (徐汇店)',
        avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=chinese%20fine%20dining%20restaurant%20logo%20elegant&image_size=square',
        rating: 4.8,
        sales: 4500,
        deliveryTime: 35,
        deliveryFee: 5,
        minOrder: 20,
        tags: ['首单减15', '35减5', '满69减10'],
        distance: '1.2km',
        description: '本店食材每日新鲜采购，匠心传承'
    },
    {
        id: 2,
        name: '望湘园·湘菜精选 (静安店)',
        avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=hunan%20chinese%20food%20spicy%20dishes&image_size=square',
        rating: 4.8,
        sales: 1200,
        deliveryTime: 35,
        deliveryFee: 5,
        minOrder: 20,
        tags: ['首单立减', '配送费满减'],
        distance: '1.2km'
    },
    {
        id: 3,
        name: '霸王茶姬 (中信泰富店)',
        avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=chinese%20style%20milk%20tea%20cup%20elegant&image_size=square',
        rating: 4.9,
        sales: 3500,
        deliveryTime: 25,
        deliveryFee: 0,
        minOrder: 15,
        tags: ['免配送费', '新品上市'],
        distance: '800m'
    },
    {
        id: 4,
        name: '麦当劳麦乐送 (北京西路店)',
        avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=mcdonalds%20burger%20fries%20fast%20food&image_size=square',
        rating: 4.7,
        sales: 5000,
        deliveryTime: 20,
        deliveryFee: 9,
        minOrder: 0,
        tags: ['准时达', '满40减10'],
        distance: '1.5km'
    },
    {
        id: 5,
        name: '大董烤鸭 (外滩店)',
        avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=peking%20duck%20chinese%20cuisine%20elegant&image_size=square',
        rating: 4.9,
        sales: 800,
        deliveryTime: 45,
        deliveryFee: 15,
        minOrder: 100,
        tags: ['高端餐厅', '招牌烤鸭'],
        distance: '2.0km'
    },
    {
        id: 6,
        name: '喜茶 (人民广场店)',
        avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=boba%20tea%20tapioca%20drink%20modern&image_size=square',
        rating: 4.8,
        sales: 6200,
        deliveryTime: 20,
        deliveryFee: 5,
        minOrder: 18,
        tags: ['人气奶茶', '买一送一'],
        distance: '600m'
    }
];

const menuData = {
    1: {
        categories: ['热门', '精品私房菜', '超值套餐', '特色小吃', '清爽饮品', '主食'],
        items: {
            '热门': [
                { id: 101, name: '招牌红烧肉', desc: '肥而不腻，入口即化，经典本帮菜', price: 68, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=braised%20pork%20belly%20chinese%20style%20hongshaorou&image_size=square', sales: 1200, recommend: true },
                { id: 102, name: '清蒸大黄鱼', desc: '每日鲜捕，肉质细嫩，清淡鲜美', price: 88, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=steamed%20yellow%20croaker%20fish%20chinese%20cuisine&image_size=square', sales: 450 },
                { id: 103, name: '干锅有机花菜', desc: '香脆入味，微辣适口', price: 32, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=dry%20pot%20cauliflower%20chinese%20vegetable&image_size=square', sales: 800 },
                { id: 104, name: '农家小炒肉', desc: '精选五花肉，配以农家线椒', price: 42, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=farm%20style%20pork%20stir%20fry%20chinese&image_size=square', sales: 950 },
                { id: 105, name: '杨枝甘露', desc: '真材实料，芒果香甜，西柚微酸', price: 18, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=chinese%20dessert%20mango%20sago%20pomelo&image_size=square', sales: 2000, recommend: true }
            ],
            '精品私房菜': [
                { id: 201, name: '葱烧海参', desc: '精选关东参，葱香浓郁', price: 168, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=braised%20sea%20cucumber%20with%20scallion%20chinese&image_size=square', sales: 280 },
                { id: 202, name: '佛跳墙', desc: '多种珍馐，文火慢炖', price: 288, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=buddha%20jumps%20over%20the%20wall%20chinese%20soup&image_size=square', sales: 150 },
                { id: 203, name: '蟹粉豆腐', desc: '新鲜蟹粉，嫩滑豆腐', price: 58, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=crab%20meat%20tofu%20chinese%20dish&image_size=square', sales: 520 },
                { id: 204, name: '响油鳝糊', desc: '传统本帮，鲜嫩爽滑', price: 68, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=braised%20eel%20shanghai%20style%20chinese&image_size=square', sales: 380 }
            ],
            '超值套餐': [
                { id: 301, name: '双人套餐A', desc: '红烧肉+青菜+米饭x2+汤', price: 128, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=chinese%20set%20meal%20two%20person%20lunch&image_size=square', sales: 680, recommend: true },
                { id: 302, name: '三人家庭套餐', desc: '四菜一汤+米饭x3', price: 198, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=chinese%20family%20dinner%20set%20meal&image_size=square', sales: 420 },
                { id: 303, name: '商务单人餐', desc: '主菜+配菜+汤+水果', price: 68, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=business%20lunch%20set%20chinese%20meal&image_size=square', sales: 890 }
            ],
            '特色小吃': [
                { id: 401, name: '葱油拌面', desc: '手工面条，葱香四溢', price: 18, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=scallion%20oil%20noodles%20shanghai%20style&image_size=square', sales: 1200 },
                { id: 402, name: '生煎包', desc: '皮薄底脆，汤汁鲜美', price: 22, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=shanghai%20pan%20fried%20buns%20shengjian&image_size=square', sales: 1500 },
                { id: 403, name: '桂花糖粥', desc: '香甜软糯，暖胃暖心', price: 12, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=osmanthus%20sweet%20porridge%20chinese%20dessert&image_size=square', sales: 800 }
            ],
            '清爽饮品': [
                { id: 501, name: '秘制酸梅汤', desc: '冰镇 / 500ml', price: 12, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=sour%20plum%20drink%20chinese%20traditional&image_size=square', sales: 2000 },
                { id: 502, name: '鲜榨橙汁', desc: '现榨 / 400ml', price: 18, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=fresh%20orange%20juice%20glass&image_size=square', sales: 1500 },
                { id: 503, name: '龙井绿茶', desc: '明前龙井 / 热饮', price: 28, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=longjing%20green%20tea%20chinese&image_size=square', sales: 600 }
            ],
            '主食': [
                { id: 601, name: '五常大米饭', desc: '东北五常稻花香', price: 5, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=steamed%20rice%20bowl%20chinese&image_size=square', sales: 3000 },
                { id: 602, name: '蛋炒饭', desc: '粒粒分明，蛋香浓郁', price: 15, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=egg%20fried%20rice%20chinese&image_size=square', sales: 1200 },
                { id: 603, name: '扬州炒饭', desc: '虾仁火腿，经典美味', price: 22, image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=yangzhou%20fried%20rice%20chinese&image_size=square', sales: 850 }
            ]
        }
    }
};

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : {};
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(item) {
    const cart = getCart();
    const shopId = 1;
    if (!cart[shopId]) {
        cart[shopId] = [];
    }
    const existingItem = cart[shopId].find(i => i.id === item.id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart[shopId].push({ ...item, quantity: 1 });
    }
    saveCart(cart);
    updateCartUI();
}

function removeFromCart(itemId) {
    const cart = getCart();
    const shopId = 1;
    if (cart[shopId]) {
        cart[shopId] = cart[shopId].filter(item => item.id !== itemId);
        saveCart(cart);
        updateCartUI();
    }
}

function updateQuantity(itemId, delta) {
    const cart = getCart();
    const shopId = 1;
    if (cart[shopId]) {
        const item = cart[shopId].find(i => i.id === itemId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                removeFromCart(itemId);
            } else {
                saveCart(cart);
                updateCartUI();
            }
        }
    }
}

function getCartTotal() {
    const cart = getCart();
    let total = 0;
    let count = 0;
    Object.values(cart).forEach(shopItems => {
        shopItems.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;
        });
    });
    return { total, count };
}

function updateCartUI() {
    const { total, count } = getCartTotal();
    const cartCountElements = document.querySelectorAll('.cart-count, .cart-badge');
    cartCountElements.forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
    });
    const priceElements = document.querySelectorAll('.total-price .price, .total-amount');
    priceElements.forEach(el => {
        el.textContent = `¥${total.toFixed(2)}`;
    });
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.textContent = `去结算(${count})`;
        submitBtn.disabled = count === 0;
    }
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = count === 0;
    }
    if (window.location.pathname.includes('cart.html')) {
        renderCartPage();
    }
}

function renderShopList(shops) {
    const shopList = document.getElementById('shopList');
    if (!shopList) return;
    
    shopList.innerHTML = shops.map(shop => `
        <div class="shop-item" onclick="goToDetail(${shop.id})">
            <img src="${shop.avatar}" alt="${shop.name}" class="shop-avatar">
            <div class="shop-info">
                <div>
                    <h3 class="shop-name">${shop.name}</h3>
                    <div class="shop-meta">
                        <i class="fas fa-star"></i>
                        <span>${shop.rating}</span>
                        <span>月售${shop.sales}</span>
                        <span>起送¥${shop.minOrder}</span>
                        <span>配送¥${shop.deliveryFee}</span>
                    </div>
                </div>
                <div class="shop-tags">
                    ${shop.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="shop-right">
                <span class="delivery-time">${shop.deliveryTime}分钟</span>
                <span class="delivery-distance">${shop.distance}</span>
            </div>
        </div>
    `).join('');
}

function goToDetail(shopId) {
    window.location.href = `detail.html?id=${shopId}`;
}

function renderDetailPage(shopId) {
    const shop = shopsData.find(s => s.id === shopId);
    const menu = menuData[shopId];
    
    if (!shop || !menu) {
        return;
    }
    
    const shopInfo = document.getElementById('shopInfo');
    if (shopInfo) {
        shopInfo.innerHTML = `
            <div class="shop-info-header">
                <img src="${shop.avatar}" alt="${shop.name}" class="shop-logo">
                <div class="shop-main-info">
                    <h2 class="shop-title">${shop.name}</h2>
                    <div class="shop-rating-info">
                        <i class="fas fa-star"></i>
                        <span>${shop.rating}</span>
                        <span>月售${shop.sales}+</span>
                        <span>配送约${shop.deliveryTime}分钟</span>
                    </div>
                    <div class="shop-promotions">
                        ${shop.tags.map(tag => `<span class="promo-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
            <p class="shop-desc">${shop.description || ''}</p>
        `;
    }
    
    const categoryTabs = document.getElementById('categoryTabs');
    if (categoryTabs) {
        categoryTabs.innerHTML = menu.categories.map((cat, idx) => 
            `<span class="category-tab ${idx === 0 ? 'active' : ''}" onclick="showCategory('${cat}')">${cat}</span>`
        ).join('');
    }
    
    const menuSidebar = document.getElementById('menuSidebar');
    if (menuSidebar) {
        menuSidebar.innerHTML = menu.categories.map((cat, idx) => 
            `<div class="sidebar-item ${idx === 0 ? 'active' : ''}" onclick="showCategory('${cat}')">${cat}</div>`
        ).join('');
    }
    
    showCategory(menu.categories[0]);
}

function showCategory(categoryName) {
    const menu = menuData[1];
    const items = menu.items[categoryName];
    
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(el => el.classList.remove('active'));
    document.querySelector(`.sidebar-item:contains('${categoryName}')`)?.classList.add('active');
    
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(el => el.classList.remove('active'));
    document.querySelector(`.category-tab:contains('${categoryName}')`)?.classList.add('active');
    
    const menuContent = document.getElementById('menuContent');
    if (menuContent && items) {
        const cart = getCart()[1] || [];
        menuContent.innerHTML = items.map(item => {
            const cartItem = cart.find(c => c.id === item.id);
            const quantity = cartItem ? cartItem.quantity : 0;
            return `
                <div class="menu-item" data-item-id="${item.id}">
                    <img src="${item.image}" alt="${item.name}" class="menu-item-img">
                    <div class="menu-item-info">
                        <div>
                            <h4 class="menu-item-name">${item.name}</h4>
                            <p class="menu-item-desc">${item.desc}</p>
                            <div class="menu-item-meta">
                                <span>月售${item.sales}</span>
                                ${item.recommend ? '<span class="recommend">推荐</span>' : ''}
                            </div>
                        </div>
                        <div class="menu-item-price">¥${item.price}</div>
                    </div>
                    ${quantity > 0 ? `
                        <div class="quantity-control">
                            <button class="qty-btn minus" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span class="qty-count">${quantity}</span>
                            <button class="qty-btn plus" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    ` : `
                        <button class="add-btn" onclick="addToCart(${JSON.stringify(item).replace(/"/g, '&quot;')})">+</button>
                    `}
                </div>
            `;
        }).join('');
    }
}

function renderCartPage() {
    const cart = getCart();
    const cartList = document.getElementById('cartList');
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.getElementById('cartContent');
    
    if (!cartList || !emptyCart) return;
    
    const shopId = 1;
    const items = cart[shopId] || [];
    
    if (items.length === 0) {
        cartList.classList.remove('show');
        emptyCart.style.display = 'flex';
        return;
    }
    
    emptyCart.style.display = 'none';
    cartList.classList.add('show');
    
    const shop = shopsData.find(s => s.id === shopId);
    cartList.innerHTML = `
        <div class="cart-shop-item">
            <div class="cart-shop-header">
                <input type="checkbox" id="shopCheck" checked>
                <span class="cart-shop-name">${shop?.name || '未知店铺'}</span>
            </div>
            ${items.map(item => `
                <div class="cart-item">
                    <input type="checkbox" class="cart-item-checkbox" checked>
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <div>
                            <h4 class="cart-item-name">${item.name}</h4>
                            <p class="cart-item-spec">${item.desc}</p>
                        </div>
                        <div class="cart-item-price">¥${item.price}</div>
                    </div>
                    <div class="cart-item-qty">
                        <button class="cart-qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="cart-qty-count">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <i class="fas fa-trash delete-item" onclick="removeFromCart(${item.id})"></i>
                </div>
            `).join('')}
        </div>
    `;
}

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const keyword = e.target.value.toLowerCase().trim();
        if (keyword) {
            const filtered = shopsData.filter(shop => 
                shop.name.toLowerCase().includes(keyword)
            );
            renderShopList(filtered);
        } else {
            renderShopList(shopsData);
        }
    });
}

function initEvents() {
    document.addEventListener('DOMContentLoaded', function() {
        updateCartUI();
        
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            renderShopList(shopsData);
            initSearch();
        } else if (window.location.pathname.includes('detail.html')) {
            const params = new URLSearchParams(window.location.search);
            const shopId = parseInt(params.get('id')) || 1;
            renderDetailPage(shopId);
        } else if (window.location.pathname.includes('cart.html')) {
            renderCartPage();
            
            const goShoppingBtn = document.querySelector('.go-shopping-btn');
            if (goShoppingBtn) {
                goShoppingBtn.addEventListener('click', () => {
                    window.location.href = 'index.html';
                });
            }
            
            const submitBtn = document.getElementById('submitBtn');
            if (submitBtn) {
                submitBtn.addEventListener('click', () => {
                    alert('订单提交成功！感谢您的订购！');
                    localStorage.removeItem('cart');
                    updateCartUI();
                });
            }
        }
    });
}

initEvents();
