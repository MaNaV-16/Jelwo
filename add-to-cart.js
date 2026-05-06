document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================
    // 1. DYNAMIC CART LOGIC (LOCALSTORAGE)
    // ==========================================
    const cartTableBody = document.querySelector('.all-cart-item');
    const cartSection = document.getElementById('cart-section');
    const emptyMessage = document.querySelector('.cart-empty-title');
    const shippingMessage = document.getElementById('shippingMessage');
    const shippingProgressFill = document.getElementById('shippingProgressFill');
    const subtotalValue = document.getElementById('summarySubtotal');
    const cartBadge = document.querySelector('.icon-cart span');
    const totalWrapper = document.querySelector('.total-wrpper');

    const shippingGoal = 100.00; // Free shipping ka target yahan set karein

    function loadCart() {
        let cart = JSON.parse(localStorage.getItem('jelwo_cart')) || [];
        
        // Update header cart badge
        let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartBadge) cartBadge.innerText = `(${totalItems})`;

        // Agar cart khali hai
        if (cart.length === 0) {
            if (cartSection) cartSection.style.display = 'none';
            if (totalWrapper) totalWrapper.style.display = 'none';
            if (emptyMessage) emptyMessage.style.display = 'block';
            if (subtotalValue) subtotalValue.textContent = '00.00';
            if (shippingProgressFill) shippingProgressFill.style.width = '0%';
            if (shippingMessage) shippingMessage.innerHTML = "SPEND RS. " + shippingGoal.toFixed(2) + " MORE AND GET FREE SHIPPING!";
            return;
        }

        // Agar cart mein products hain
        if (cartSection) cartSection.style.display = 'block';
        if (totalWrapper) totalWrapper.style.display = 'block';
        if (emptyMessage) emptyMessage.style.display = 'none';
        if (cartTableBody) cartTableBody.innerHTML = '';

        cart.forEach((item, index) => {
            let itemTotal = item.price * item.quantity;
            let tr = document.createElement('tr');
            tr.classList.add('cart-item');
            
            tr.innerHTML = `
                <td class="cart-item-product d-flex align-items-center">
                    <div class="cart-item-product-img">
                        <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 5px;">
                    </div>
                    <div class="cart-item-product-info ml-3">
                        <h5 class="m-0" style="font-size: 16px; font-weight: 500;">${item.name}</h5>
                        <p class="m-0" style="color: #a88165; font-size: 14px;">Rs. ${item.price.toFixed(2)}</p>
                    </div>
                </td>
                <td class="cart-item-quantity">
                    <div class="cart-item-quantity-wrapper d-flex align-items-center">
                        <div class="quantity-controls d-flex align-items-center">
                            <button type="button" class="cart-item-quantity-btn cart-item-quantity-btn-minus" data-index="${index}">-</button>
                            <input type="number" class="cart-item-quantity-input" value="${item.quantity}" data-price="${item.price}" readonly style="width: 40px; text-align: center; border: none; background: transparent; font-weight: 600;">
                            <button type="button" class="cart-item-quantity-btn cart-item-quantity-btn-plus" data-index="${index}">+</button>
                        </div>
                        <div class="delete-btn ml-3" data-index="${index}" style="cursor: pointer; color: #dc3545; font-size: 18px;">
                            <i class="fa-regular fa-trash-can"></i>
                        </div>
                    </div>
                </td>
                <td class="cart-item-total text-right" style="font-weight: 600; font-size: 16px;">
                    RS. <span class="item-total-price">${itemTotal.toFixed(2)}</span>
                </td>
            `;
            cartTableBody.appendChild(tr);
        });

        updateCartTotals();
        attachCartEvents();
    }

    function updateCartTotals() {
        if (!shippingMessage) return; 
        var totalAmount = 0;
        
        document.querySelectorAll('.cart-item').forEach(function(row) {
            var input = row.querySelector('.cart-item-quantity-input');
            var totalEl = row.querySelector('.item-total-price');
            if (input && totalEl) {
                var qty = parseInt(input.value) || 0;
                var price = parseFloat(input.getAttribute('data-price')) || 0;
                totalAmount += (qty * price);
            }
        });
        
        if (subtotalValue) subtotalValue.textContent = totalAmount.toFixed(2);
        
        if (totalAmount >= shippingGoal) {
            shippingProgressFill.style.width = '100%';
            shippingMessage.innerHTML = "CONGRATULATIONS, YOU'VE GOT FREE SHIPPING!";
            shippingProgressFill.style.background = "#b18b6e"; 
        } else {
            var percentage = (totalAmount / shippingGoal) * 100;
            shippingProgressFill.style.width = percentage + '%';
            var diff = shippingGoal - totalAmount;
            shippingMessage.innerHTML = "SPEND RS. <span id='shippingRemaining'>" + diff.toFixed(2) + "</span> MORE AND GET FREE SHIPPING!";
            shippingProgressFill.style.background = "repeating-linear-gradient(-45deg, #b18b6e, #b18b6e 10px, #c19a79 10px, #c19a79 20px)";
        }
    }

    function attachCartEvents() {
        let cart = JSON.parse(localStorage.getItem('jelwo_cart')) || [];

        // Minus Button
        document.querySelectorAll('.cart-item-quantity-btn-minus').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                let idx = this.getAttribute('data-index');
                if (cart[idx].quantity > 1) {
                    cart[idx].quantity -= 1;
                    localStorage.setItem('jelwo_cart', JSON.stringify(cart));
                    loadCart(); 
                }
            });
        });

        // Plus Button
        document.querySelectorAll('.cart-item-quantity-btn-plus').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                let idx = this.getAttribute('data-index');
                cart[idx].quantity += 1;
                localStorage.setItem('jelwo_cart', JSON.stringify(cart));
                loadCart(); 
            });
        });

        // Delete Item Button
        document.querySelectorAll('.delete-btn').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                let idx = this.getAttribute('data-index');
                cart.splice(idx, 1); 
                localStorage.setItem('jelwo_cart', JSON.stringify(cart));
                loadCart(); 
            });
        });
    }

    // Page load hote hi cart ko render karein
    loadCart();


    // ==========================================
    // 2. SWIPERS & SLIDERS INITIALIZATION
    // ==========================================
    
    // Popular Collection Mega Menu Swiper
    var collectionSwiper = new Swiper(".collection-swiper", {
        slidesPerView: 2,
        spaceBetween: 20,
        loop: true,
        speed: 600,
        observer: true,
        observeParents: true,
        navigation: { nextEl: ".collection-next", prevEl: ".collection-prev" },
        autoplay: { delay: 3000, disableOnInteraction: false }
    });

    // Main Hero Slider
    var swiper = new Swiper(".mySwiper", {
        loop: true,
        speed: 1000,
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
        autoplay: { delay: 6000, disableOnInteraction: false }
    });

    // Category Swiper
    var categorySwiper = new Swiper(".categorySwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 800,
        autoplay: { delay: 3500, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            992: { slidesPerView: 3, spaceBetween: 30 }
        }
    });

    // New Jewelry Swiper
    var newJewelrySwiper = new Swiper(".mySwiper3", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 800,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            992: { slidesPerView: 3, spaceBetween: 30 },
            1200: { slidesPerView: 4, spaceBetween: 30 }
        }
    });

    // Trending Products Swiper
    var TrendingProductsSwiper = new Swiper(".mySwiper4", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 800,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            992: { slidesPerView: 3, spaceBetween: 30 },
            1200: { slidesPerView: 4, spaceBetween: 30 }
        }
    });

    // Testimonial Swiper
    var testimonialSwiper = new Swiper(".testimonialSwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 800,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            768: { slidesPerView: 2, spaceBetween: 30 },
            992: { slidesPerView: 2, spaceBetween: 40 }
        }
    });

    // Jewelry News Swiper
    var newsSwiper = new Swiper(".mySwiper5", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 800,
        autoplay: { delay: 4500 },
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 30 }
        }
    });

    // Watch & Shop Reels Swiper
    var reelsSwiper = new Swiper(".mySwiper6", {
        slidesPerView: 2,
        spaceBetween: 15,
        loop: true,
        speed: 800,
        autoplay: { delay: 3500, disableOnInteraction: false },
        breakpoints: {
            576: { slidesPerView: 3, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 25 },
            1024: { slidesPerView: 5, spaceBetween: 30 }
        }
    });


    // ==========================================
    // 3. COUNTDOWN TIMERS
    // ==========================================
    function updateTimers() {
        const timers = document.querySelectorAll('.new-jewelry-timer, .trending-timer');

        timers.forEach(timer => {
            const targetDateString = timer.getAttribute('data-date');
            if (!targetDateString) return;

            const targetDate = new Date(targetDateString).getTime();
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                timer.innerHTML = "<div class='time-part'><span>00</span><p>EXPIRED</p></div>";
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const daysEl = timer.querySelector('.days');
            const hoursEl = timer.querySelector('.hours');
            const minutesEl = timer.querySelector('.minutes');
            const secondsEl = timer.querySelector('.seconds');

            if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
            if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.innerText = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.innerText = seconds.toString().padStart(2, '0');
        });
    }
    updateTimers();
    setInterval(updateTimers, 1000);


    // ==========================================
    // 4. MOBILE SIDEBAR & NAVIGATION
    // ==========================================
    var sidebar = document.getElementById('mobileSidebar');
    var overlay = document.getElementById('sidebarOverlay');
    var sidebarClose = document.getElementById('sidebarClose');
    var sidebarToggles = document.querySelectorAll('.sidebar-toggle');

    function openSidebar() {
        if (sidebar) sidebar.classList.add('active');
        if (overlay) overlay.classList.add('active');
        document.body.classList.add('sidebar-open');
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.classList.remove('sidebar-open');
    }

    sidebarToggles.forEach(function(btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            openSidebar();
        });
    });

    if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
    if (overlay) overlay.addEventListener('click', closeSidebar);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeSidebar();
    });

    var bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    bottomNavItems.forEach(function(item) {
        item.addEventListener('click', function () {
            bottomNavItems.forEach(function(i) { i.classList.remove('active'); });
            item.classList.add('active');
        });
    });

    var submenuToggles = document.querySelectorAll('.submenu-toggle');
    submenuToggles.forEach(function(toggle) {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            var parentLi = this.closest('li.has-submenu');
            if (!parentLi) return;
            var submenu = parentLi.querySelector(':scope > .sidebar-submenu');
            var icon = this.querySelector('i');
            
            if (submenu && submenu.style.display === 'block') {
                submenu.style.display = 'none';
                if (icon) {
                    icon.classList.remove('fa-minus');
                    icon.classList.add('fa-plus');
                }
            } else if (submenu) {
                submenu.style.display = 'block';
                if (icon) {
                    icon.classList.remove('fa-plus');
                    icon.classList.add('fa-minus');
                }
            }
        });
    });

});