// === JSON DATA ===
        const productsData = [
            { id: 1, name: "Chocolate Brownie", category: "Brownie", desc: "Rich & fudgy chocolate goodness. Baked with pure Belgian cocoa and fresh cream.", price: 350, imgIcon: "🍫", type: "featured", badge: "Bestseller" },
            { id: 2, name: "Fudge Brownie", category: "Brownie", desc: "Extra chocolate, extra love. A dense fudge center that melts in your mouth.", price: 380, imgIcon: "🍩", type: "featured", badge: "New" },
            { id: 3, name: "Chocolate Pastry", category: "Pastry", desc: "Moist layers of chocolate bliss. Topped with rich ganache.", price: 250, imgIcon: "🍰", type: "featured", badge: "" },
            { id: 4, name: "Vanilla Pastry", category: "Pastry", desc: "Classic vanilla bean dream. Light, fluffy, and perfectly sweet.", price: 250, imgIcon: "🧁", type: "featured", badge: "Popular" },
            { id: 5, name: "Strawberry Sundae", category: "Sundae", desc: "Berry bliss in every spoon. Fresh strawberries and homemade ice cream.", price: 450, imgIcon: "🍓", type: "featured", badge: "Seasonal" },
            { id: 6, name: "Chocolate Sundae", category: "Sundae", desc: "Creamy & rich indulgence. Loaded with chocolate sauce and brownie chunks.", price: 450, imgIcon: "🍦", type: "featured", badge: "" },
            { id: 7, name: "Lotus Dessert Cup", category: "Dessert Cup", desc: "Biscoff crunch paradise. Layers of cream and speculoos.", price: 420, imgIcon: "🥄", type: "featured", badge: "Trending" },
            { id: 8, name: "Caramel Dessert Cup", category: "Dessert Cup", desc: "Salted caramel perfection. Butterscotch sauce with whipped cream.", price: 420, imgIcon: "🍮", type: "featured", badge: "" },
            { id: 9, name: "Gulab Jamun", category: "Traditional", desc: "Soft & aromatic milk dumplings soaked in rose-cardamom syrup (6 pcs).", price: 700, imgIcon: "🍡", type: "traditional", badge: "Classic" },
            { id: 10, name: "Cham Cham", category: "Traditional", desc: "Creamy delight made from fresh chenna, coated in coconut (6 pcs).", price: 750, imgIcon: "🥛", type: "traditional", badge: "" },
            { id: 11, name: "Balushahi", category: "Traditional", desc: "Flaky sweet perfection fried in pure ghee (4 pcs).", price: 850, imgIcon: "🍪", type: "traditional", badge: "Authentic" },
            { id: 12, name: "Patisa", category: "Traditional", desc: "Soan papdi style crunch, flaky and sweet.", price: 900, imgIcon: "🍬", type: "traditional", badge: "" },
            { id: 13, name: "Rasgulla", category: "Traditional", desc: "Spongy chenna balls dipped in light sugar syrup (6 pcs).", price: 720, imgIcon: "⚪", type: "traditional", badge: "Festive" },
            { id: 14, name: "Barfi", category: "Traditional", desc: "Milk & pistachio fudge, thick and rich.", price: 800, imgIcon: "🟡", type: "traditional", badge: "Premium" }
        ];

        const featuresData = [
            { icon: "fas fa-seedling", title: "Freshly Made Daily", desc: "Baked fresh every morning with love" },
            { icon: "fas fa-certificate", title: "Premium Ingredients", desc: "Real butter, pure ghee, organic ingredients" },
            { icon: "fas fa-home", title: "Homemade Quality", desc: "Authentic taste, zero preservatives" },
            { icon: "fas fa-truck", title: "Home Delivery", desc: "Fresh delivery right to your doorstep" }
        ];

        const reviewsData = [
            { name: "Sana Ahmed", initial: "SA", text: "The brownies are heavenly! Truly homemade taste that reminds me of childhood.", stars: 5 },
            { name: "Omar Riaz", initial: "OR", text: "Traditional gulab jamun reminds me of my mother's kitchen. Absolutely authentic!", stars: 5 },
            { name: "Fatima Z.", initial: "FZ", text: "Best sundaes in town, creamy and rich! My kids absolutely love them.", stars: 5 },
            { name: "Ahmed Khan", initial: "AK", text: "Ordered for a party and everyone was asking where I got the sweets from!", stars: 5 }
        ];

        const timelineData = [
            { year: "2015", text: "Started in a small Karachi home kitchen" },
            { year: "2018", text: "Expanded menu to 20+ varieties of desserts" },
            { year: "2022", text: "Reached 5000+ happy families across the city" },
            { year: "2025", text: "Launched nationwide online shipping" }
        ];

        // === CART LOGIC ===
        let cart = JSON.parse(localStorage.getItem('sweetCart')) || [];
        const saveCart = () => { localStorage.setItem('sweetCart', JSON.stringify(cart)); updateCartBadge(); };
        const updateCartBadge = () => { document.getElementById('cartBadge').innerText = cart.reduce((s, i) => s + i.qty, 0); };

        function addToCart(id, e) {
            if (e) e.stopPropagation(); // Prevent opening modal when clicking Add button
            const item = cart.find(i => i.id === id);
            if (item) item.qty++; else { const p = productsData.find(p => p.id === id); cart.push({ ...p, qty: 1 }); }
            saveCart(); renderCart();
            showToast('Added to cart successfully!');
        }
        function removeCartItem(id) { cart = cart.filter(i => i.id !== id); saveCart(); renderCart(); }
        function updateQty(id, delta) { const i = cart.find(i => i.id === id); if (i) { i.qty += delta; if (i.qty <= 0) removeCartItem(id); else { saveCart(); renderCart(); } } }

        // === MODAL LOGIC ===
        const modal = document.getElementById('productModal');

        function openModal(id) {
            const p = productsData.find(prod => prod.id === id);
            if (!p) return;
            document.getElementById('modalEmoji').innerText = p.imgIcon;
            document.getElementById('modalTitle').innerText = p.name;
            document.getElementById('modalDesc').innerText = p.desc;
            document.getElementById('modalPrice').innerText = `Rs. ${p.price}`;
            document.getElementById('modalAddBtn').onclick = (e) => { addToCart(id, e); closeModal(); };
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scroll
        }

        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        document.getElementById('modalClose').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

        // === TOAST ===
        function showToast(msg) {
            const t = document.getElementById('toast'); t.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`; t.classList.add('show');
            setTimeout(() => t.classList.remove('show'), 3000);
        }

        // === RENDER FUNCTIONS ===
        function renderProducts(containerId, data) {
            const el = document.getElementById(containerId); if (!el) return;
            el.innerHTML = data.map((p, i) => `
            <div class="product-card reveal reveal-delay-${i % 4 + 1}" onclick="openModal(${p.id})">
                <div class="product-img-box">${p.imgIcon}${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}</div>
                <div class="product-body">
                    <div class="product-category">${p.category}</div>
                    <h3 class="product-name">${p.name}</h3>
                    <p class="product-desc">${p.desc.split('.')[0]}.</p>
                    <div class="product-footer">
                        <span class="product-price">Rs. ${p.price}</span>
                        <button class="add-btn" onclick="addToCart(${p.id}, event)"><i class="fas fa-plus"></i> Add</button>
                    </div>
                </div>
            </div>
        `).join('');
            observeReveal();
        }

        function renderFeatures() {
            const el = document.getElementById('featuresGrid'); if (!el) return;
            el.innerHTML = featuresData.map((f, i) => `
            <div class="feature-card reveal reveal-delay-${i % 4 + 1}">
                <div class="feature-icon"><i class="${f.icon}"></i></div>
                <h3 style="color:var(--secondary); margin-bottom:5px;">${f.title}</h3>
                <p style="font-size:0.9rem; color:var(--text-light);">${f.desc}</p>
            </div>
        `).join('');
            observeReveal();
        }

        function renderReviews() {
            const el = document.getElementById('reviewsContainer'); if (!el) return;
            el.innerHTML = reviewsData.map(r => `
            <div class="review-card">
                <div class="review-quote">”</div>
                <div class="review-stars">${'<i class="fas fa-star"></i>'.repeat(r.stars)}</div>
                <p class="review-text">${r.text}</p>
                <div class="review-author">
                    <div class="author-avatar">${r.initial}</div>
                    <div class="author-name">${r.name}</div>
                </div>
            </div>
        `).join('');
        }

        function renderCategories() {
            const el = document.getElementById('categoriesGrid'); if (!el) return;
            const cats = [...new Map(productsData.map(p => [p.category, { name: p.category, icon: p.imgIcon, count: productsData.filter(x => x.category === p.category).length }])).values()];
            const bgs = [
                'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1551024601-bec78aea704b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1567337710282-00832b415979?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
            ];
            el.innerHTML = cats.map((c, i) => `
            <div class="category-card reveal reveal-delay-${i % 4 + 1}" onclick="goToCategory('${c.name}')">
                <div class="category-bg" style="background-image: url('${bgs[i % bgs.length]}')"></div>
                <div class="category-overlay">
                    <div class="cat-icon">${c.icon}</div>
                    <h3 class="cat-name">${c.name}</h3>
                    <p class="cat-count">${c.count} Items</p>
                    <span class="cat-btn">Explore Now</span>
                </div>
            </div>
        `).join('');
            observeReveal();
        }

        function renderTimeline() {
            const el = document.getElementById('timelineContainer'); if (!el) return;
            el.innerHTML = timelineData.map((t, i) => `
            <div class="timeline-item reveal">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-year">${t.year}</div>
                    <p style="color:var(--text-light); margin-top:5px;">${t.text}</p>
                </div>
            </div>
        `).join('');
            observeReveal();
        }

        function renderCart() {
            const el = document.getElementById('cartItemsContainer');
            const subTotalEl = document.getElementById('subTotal');
            const grandTotalEl = document.getElementById('grandTotal');

            if (cart.length === 0) {
                el.innerHTML = `<div style="text-align:center; padding:3rem; background:#fff; border-radius:16px; border-left: 5px solid var(--secondary);"><h3 style="color:var(--secondary);">Your cart is empty</h3><p style="color:var(--text-light); margin:1rem 0;">Looks like you haven't added any sweets yet.</p><a href="#" data-page="products" class="btn btn-accent">Browse Desserts</a></div>`;
            } else {
                el.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-emoji">${item.imgIcon}</div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">Rs. ${item.price} × ${item.qty}</div>
                    </div>
                    <div class="cart-qty">
                        <button onclick="updateQty(${item.id}, -1)">−</button>
                        <span style="font-weight:600; min-width:20px; text-align:center;">${item.qty}</span>
                        <button onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                    <button onclick="removeCartItem(${item.id})" style="background:none; border:none; color:#e74c3c; cursor:pointer; font-size:1.1rem;"><i class="fas fa-trash-alt"></i></button>
                </div>
            `).join('');
            }
            const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
            subTotalEl.innerText = `Rs. ${total}`;
            grandTotalEl.innerText = `Rs. ${total}`;
        }

        // === NAVIGATION ===
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
                document.getElementById(`${page}-page`).classList.add('active');
                document.querySelectorAll('.nav-list a').forEach(a => a.classList.remove('active'));
                if (link.classList.contains('nav-list') || link.parentElement.classList.contains('nav-list')) link.classList.add('active');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                document.getElementById('navMenu').classList.remove('active');
            });
        });

        function goToCategory(cat) {
            document.querySelector('[data-page="products"]').click();
            setTimeout(() => {
                document.getElementById('categoryFilter').value = cat;
                filterProducts();
            }, 100);
        }

        // === FILTERS ===
        function filterProducts() {
            const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
            const cat = document.getElementById('categoryFilter')?.value || 'all';
            const filtered = productsData.filter(p => (cat === 'all' || p.category === cat) && p.name.toLowerCase().includes(search));
            renderProducts('allProductsGrid', filtered);
        }
        document.getElementById('searchInput')?.addEventListener('input', filterProducts);
        document.getElementById('categoryFilter')?.addEventListener('change', filterProducts);

        // === CAROUSEL ===
        function setupCarousel() {
            const slides = document.querySelectorAll('.carousel-slide');
            const dotsContainer = document.getElementById('carouselDots');
            let currentSlide = 0;

            slides.forEach((_, i) => {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            });

            function goToSlide(n) {
                slides[currentSlide].classList.remove('active');
                dotsContainer.children[currentSlide].classList.remove('active');
                currentSlide = (n + slides.length) % slides.length;
                slides[currentSlide].classList.add('active');
                dotsContainer.children[currentSlide].classList.add('active');
            }

            setInterval(() => goToSlide(currentSlide + 1), 5000);
        }

        // === SCROLL REVEAL ===
        function observeReveal() {
            const reveals = document.querySelectorAll('.reveal');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) { entry.target.classList.add('active'); observer.unobserve(entry.target); }
                });
            }, { threshold: 0.1 });
            reveals.forEach(el => { if (!el.classList.contains('active')) observer.observe(el); });
        }

        // === MISC ===
        document.getElementById('hamburger').addEventListener('click', () => document.getElementById('navMenu').classList.toggle('active'));
        document.getElementById('contactForm')?.addEventListener('submit', e => { e.preventDefault(); showToast('Message Sent Successfully!'); e.target.reset(); });
        document.getElementById('checkoutBtn')?.addEventListener('click', () => { if (cart.length) showToast('Order Placed! We will contact you shortly.'); else showToast('Your cart is empty!'); });

        window.addEventListener('scroll', () => {
            const btn = document.getElementById('backToTop');
            if (window.scrollY > 300) btn.classList.add('show'); else btn.classList.remove('show');
        });
        document.getElementById('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // === INIT ===
        window.addEventListener('load', () => {
            setupCarousel();
            renderFeatures();
            renderProducts('featuredGrid', productsData.filter(p => p.type === 'featured'));
            renderProducts('allProductsGrid', productsData);
            renderReviews();
            renderCategories();
            renderTimeline();
            renderCart();
            updateCartBadge();
            observeReveal();
        });