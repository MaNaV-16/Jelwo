
document.addEventListener("DOMContentLoaded", function () {
    // --- NAVBAR & FOOTER LOGIC ---

    // 1. Popular Collection Mega Menu Swiper
    if (document.querySelector(".collection-swiper")) {
        var collectionSwiper = new Swiper(".collection-swiper", {
            slidesPerView: 2,
            spaceBetween: 20,
            loop: true,
            speed: 600,
            observer: true,
            observeParents: true,
            navigation: {
                nextEl: ".collection-next",
                prevEl: ".collection-prev",
            },
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            }
        });
    }

    // 2. Mobile Sidebar Toggle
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

    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }

    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeSidebar();
        }
    });

    // 3. Bottom nav active state
    var bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    bottomNavItems.forEach(function(item) {
        item.addEventListener('click', function () {
            bottomNavItems.forEach(function(i) { i.classList.remove('active'); });
            item.classList.add('active');
        });
    });

    // 4. Sidebar Submenu Accordion Logic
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
document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================
    // 1. WISHLIST DYNAMIC LOGIC
    // ==========================================
    
    // Hum HTML mein us container ko dhundh rahe hain jahan "Your wishlist is empty" likha hai.
    // Ye `.theme-section` ke bilkul baad wala container hai.
    const wishlistWrapper = document.querySelector('.theme-section').nextElementSibling;
    const wishlistBadge = document.querySelector('.icon-wishlist span');
    const cartBadge = document.querySelector('.icon-cart span');

    // Navbar mein Cart aur Wishlist dono ke numbers update karne ka function
    function updateHeaderBadges() {
        let wishlist = JSON.parse(localStorage.getItem('jelwo_wishlist')) || [];
        let cart = JSON.parse(localStorage.getItem('jelwo_cart')) || [];
        
        if (wishlistBadge) wishlistBadge.innerText = `(${wishlist.length})`;
        
        let totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartBadge) cartBadge.innerText = `(${totalCartItems})`;
    }

    // Wishlist ko screen par dikhane ka main function
    function renderWishlist() {
        if (!wishlistWrapper) return;

        let wishlist = JSON.parse(localStorage.getItem('jelwo_wishlist')) || [];
        updateHeaderBadges();

        // Agar wishlist khali hai
        if (wishlist.length === 0) {
            wishlistWrapper.innerHTML = `
                <div class="text-center py-5">
                    <h3 style="color: #666; font-weight: 500;">Your Wishlist is Empty</h3>
                    <p class="mb-4">Looks like you haven't added anything to your wishlist yet.</p>
                    <a href="Index.html" class="theme-btn" style="padding: 12px 25px; text-decoration: none; display: inline-block;">RETURN TO STORE</a>
                </div>
            `;
            wishlistWrapper.classList.add("text-center");
            return;
        }

        // Agar items hain, toh Bootstrap Grid (Rows & Cols) generate karein
        wishlistWrapper.classList.remove("text-center"); 
        let html = '<div class="row">';
        
        wishlist.forEach((item, index) => {
            html += `
                <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
                    <div class="new-jewelry-card" style="border: 1px solid #eee; border-radius: 5px; overflow: hidden; padding-bottom: 20px; position: relative;">
                        <div class="card-side-icons" style="position: absolute; top: 10px; right: 10px; z-index: 10;">
                            <button class="icon-btn remove-wishlist-btn" data-index="${index}" title="Remove" style="background: white; border: none; width: 35px; height: 35px; border-radius: 50%; box-shadow: 0 2px 5px rgba(0,0,0,0.1); color: #dc3545; cursor: pointer;">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        
                        <div class="product-img-box text-center">
                            <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 280px; object-fit: cover;">
                        </div>
                        
                        <div class="jewelry-info text-center mt-3 px-3">
                            <p class="category-tag" style="font-size: 12px; color: #888; margin-bottom: 5px; text-transform: uppercase;">Jewelry</p>
                            <h4 class="product-name" style="font-size: 16px; margin-bottom: 5px;">${item.name}</h4>
                            <p class="price" style="color: #a88165; font-weight: 600; margin-bottom: 15px;">Rs. ${item.price.toFixed(2)}</p>
                            
                            <button class="add-to-cart-wishlist theme-btn" data-name="${item.name}" data-price="${item.price}" data-img="${item.image}" style="padding: 10px 15px; font-size: 14px; width: 100%; border: none;">ADD TO CART</button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        wishlistWrapper.innerHTML = html; // Generated grid ko HTML mein daal dein

        // Buttons click hone par action lagayein
        attachWishlistEvents();
    }

    // Remove aur Add to Cart buttons ko functional banana
    function attachWishlistEvents() {
        let wishlist = JSON.parse(localStorage.getItem('jelwo_wishlist')) || [];
        let cart = JSON.parse(localStorage.getItem('jelwo_cart')) || [];

        // 1. "X" button dabane par Wishlist se hatao
        document.querySelectorAll('.remove-wishlist-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                let idx = this.getAttribute('data-index');
                wishlist.splice(idx, 1); // Array se delete karo
                localStorage.setItem('jelwo_wishlist', JSON.stringify(wishlist));
                renderWishlist(); // Screen update karo
            });
        });

        // 2. "ADD TO CART" dabane par items seedha Cart me bhejo
        document.querySelectorAll('.add-to-cart-wishlist').forEach(btn => {
            btn.addEventListener('click', function() {
                let name = this.getAttribute('data-name');
                let price = parseFloat(this.getAttribute('data-price'));
                let image = this.getAttribute('data-img');

                // Check karein kya yeh pehle se cart mein hai
                let existingItem = cart.find(item => item.name === name);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ name, price, image, quantity: 1 });
                }

                // Cart array ko wapas LocalStorage me save karein
                localStorage.setItem('jelwo_cart', JSON.stringify(cart));
                
                // Header numbers update karein
                updateHeaderBadges();
                
                // Success message
                alert(`${name} has been successfully added to your cart!`);
            });
        });
    }

    // Page Load hote hi functions start karein
    renderWishlist();


    // ==========================================
    // 2. NAVBAR & FOOTER UI LOGIC (Aapka Code)
    // ==========================================

    // Popular Collection Mega Menu Swiper
    if (document.querySelector(".collection-swiper")) {
        var collectionSwiper = new Swiper(".collection-swiper", {
            slidesPerView: 2,
            spaceBetween: 20,
            loop: true,
            speed: 600,
            observer: true,
            observeParents: true,
            navigation: {
                nextEl: ".collection-next",
                prevEl: ".collection-prev",
            },
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            }
        });
    }

    // Mobile Sidebar Toggle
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

    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }

    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeSidebar();
        }
    });

    // Bottom nav active state
    var bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    bottomNavItems.forEach(function(item) {
        item.addEventListener('click', function () {
            bottomNavItems.forEach(function(i) { i.classList.remove('active'); });
            item.classList.add('active');
        });
    });

    // Sidebar Submenu Accordion Logic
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