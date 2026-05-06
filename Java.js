document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    
    // Select all product titles on the page
    const productTitles = document.querySelectorAll(".product-name");

    // 1. Prevent the page from refreshing when the user hits 'Enter'
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
        });
    }

    // 2. Filter products as the user types
    if (searchInput) {
        searchInput.addEventListener("keyup", (e) => {
            // Convert search to lowercase for easy matching
            const query = e.target.value.toLowerCase();

            productTitles.forEach((title) => {
                const productName = title.textContent.toLowerCase();
                
                // Find the parent container (the slide containing the whole product card)
                const productCard = title.closest(".swiper-slide");

                if (productCard) {
                    // If the product name contains the typed text, show it. Otherwise, hide it.
                    if (productName.includes(query)) {
                        productCard.style.display = ""; 
                    } else {
                        productCard.style.display = "none"; 
                    }
                }
            });
        });
    }
});
document.addEventListener("DOMContentLoaded", function () {
    // Popular Collection Mega Menu Swiper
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
});

var swiper = new Swiper(".mySwiper", {
    loop: true,
    speed: 1000, // 1 second slide transition for a premium feel
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    autoplay: {
        delay: 6000, // Auto-slide every 6 seconds
        disableOnInteraction: false,
    }
});


var categorySwiper = new Swiper(".categorySwiper", {
    slidesPerView: 1, // Default for mobile
    spaceBetween: 20,
    loop: true,       // Makes the carousel infinitely loop like the video
    speed: 800,       // Smooth, slower transition between slides
    autoplay: {
        delay: 3500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    // Responsive Breakpoints
    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        992: {
            slidesPerView: 3,
            spaceBetween: 30,
        }
    }
});


document.addEventListener("DOMContentLoaded", function () {

    // 1. Swiper Initialization
    var newJewelrySwiper = new Swiper(".mySwiper3", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 800,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        // Responsive Breakpoints matching standard e-commerce layouts
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            1200: {
                slidesPerView: 4,
                spaceBetween: 30,
            }
        }
    });

    // 2. Real-Time Countdown Timer Logic
    function updateTimers() {
        const timers = document.querySelectorAll('.new-jewelry-timer');

        timers.forEach(timer => {
            const targetDateString = timer.getAttribute('data-date');
            if (!targetDateString) return;

            const targetDate = new Date(targetDateString).getTime();
            const now = new Date().getTime();
            const distance = targetDate - now;

            // If time is up, show expired
            if (distance < 0) {
                timer.innerHTML = "<div class='time-part'><span>00</span><p>EXPIRED</p></div>";
                return;
            }

            // Calculate time left
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Find elements
            const daysEl = timer.querySelector('.days');
            const hoursEl = timer.querySelector('.hours');
            const minutesEl = timer.querySelector('.minutes');
            const secondsEl = timer.querySelector('.seconds');

            // Update DOM with leading zeros (e.g., "05" instead of "5")
            if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
            if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.innerText = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.innerText = seconds.toString().padStart(2, '0');
        });
    }

    // Run once immediately, then update every second
    updateTimers();
    setInterval(updateTimers, 1000);
});

document.addEventListener("DOMContentLoaded", function () {

    // 1. Swiper Initialization
    var TrendingProductsSwiper = new Swiper(".mySwiper4", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 800,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            992: { slidesPerView: 3, spaceBetween: 30 },
            1200: { slidesPerView: 4, spaceBetween: 30 }
        }
    });

    // 2. Real-Time Countdown Timer Logic
    function updateTimers() {
        const timers = document.querySelectorAll('.trending-timer');

        timers.forEach(timer => {
            const targetDateString = timer.getAttribute('data-date');
            if (!targetDateString) return;

            const targetDate = new Date(targetDateString).getTime();
            const now = new Date().getTime();
            const distance = targetDate - now;

            // If time is up
            if (distance < 0) {
                timer.innerHTML = "<div class='time-part'><span>00</span><p>EXPIRED</p></div>";
                return;
            }

            // Calculate time left
            const days = Math.floor(distance  (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Find elements
            const daysEl = timer.querySelector('.days');
            const hoursEl = timer.querySelector('.hours');
            const minutesEl = timer.querySelector('.minutes');
            const secondsEl = timer.querySelector('.seconds');

            // Update DOM with leading zeros
            if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
            if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.innerText = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.innerText = seconds.toString().padStart(2, '0');
        });
    }

    // Initialize timers immediately to prevent flash
    updateTimers();
    // Update every second
    setInterval(updateTimers, 1000);
});


document.addEventListener("DOMContentLoaded", function () {
    // Testimonial Swiper Initialization
    var testimonialSwiper = new Swiper(".testimonialSwiper", {
        slidesPerView: 1, // Default for mobile (1 card)
        spaceBetween: 20,
        loop: true,       // Infinite sliding
        speed: 800,       // Smooth transition
        autoplay: {
            delay: 5000,  // Stays on screen a bit longer so people can read
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        // Responsive Breakpoints
        breakpoints: {
            // Tablet and up shows 2 cards side-by-side
            768: { 
                slidesPerView: 2, 
                spaceBetween: 30 
            },
            // Desktop (optional, if you want wider spacing)
            992: { 
                slidesPerView: 2, 
                spaceBetween: 40 
            }
        }
    });

});


/* =========================================
   Mobile Sidebar Toggle
   ========================================= */
document.addEventListener("DOMContentLoaded", function () {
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

    // Open sidebar on hamburger click
    sidebarToggles.forEach(function(btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            openSidebar();
        });
    });

    // Close sidebar on close button
    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }

    // Close sidebar on overlay click
    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }

    // Close sidebar on Escape key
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
            // Only select the direct child ul.sidebar-submenu to prevent toggling all deeper levels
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
    
    // Jewelry News Swiper Initialization
    var newsSwiper = new Swiper(".mySwiper5", {
        slidesPerView: 1,         // Show 1 card on mobile
        spaceBetween: 20,
        loop: true,               // Infinite sliding
        speed: 800,               // Smooth transition speed
        autoplay: {
            delay: 4500,
           
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        // Responsive Breakpoints
        breakpoints: {
            768: {
                slidesPerView: 2, // Show 2 cards on tablets
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3, // Show 3 cards on desktop (matches video)
                spaceBetween: 30,
            }
        }
    });

});

document.addEventListener("DOMContentLoaded", function () {
    
    // Watch & Shop Reels Swiper Initialization
    var reelsSwiper = new Swiper(".mySwiper6", {
        slidesPerView: 2,         // Show 2 narrow reels on mobile phones
        spaceBetween: 15,
        loop: true,               // Infinite loop
        speed: 800,               // Smooth sliding transition
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
        },
        // Responsive Breakpoints
        breakpoints: {
            576: {
                slidesPerView: 3, // Small tablets
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 4, // Tablets
                spaceBetween: 25,
            },
            1024: {
                slidesPerView: 5, // Desktop displays 5 reels side-by-side
                spaceBetween: 30,
            }
        }
    });

});
// ==========================================
// ADD TO CART LOGIC FOR MAIN PAGE
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    const cartBadge = document.querySelector('.icon-cart span');
    
    // Purana cart data fetch karein ya naya khali array banayein
    let cart = JSON.parse(localStorage.getItem('jelwo_cart')) || [];

    // Header mein cart badge update karne ka function
    function updateCartBadge() {
        let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartBadge) cartBadge.innerText = `(${totalItems})`;
    }
    updateCartBadge(); // Page load par update karein

    // Sabhi Add to Cart buttons ko select karein (Normal cards aur Reels dono)
    const addBtns = document.querySelectorAll('.add-to-cart-btn, .reels-add-to-cart-btn');

    addBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Jis button par click hua, uska parent card find karein
            const card = this.closest('.new-jewelry-card, .Trending-jewelry-card, .Tranding-jewelry-card, .watch-shop-reels-item');
            if (!card) return;

            // Details extract karein
            const nameEl = card.querySelector('.product-name, .reel-product-name');
            const priceEl = card.querySelector('.price, .reels-product-price');
            const imgEl = card.querySelector('img');
            
            const name = nameEl ? nameEl.innerText.trim() : 'Jewelry Item';
            const image = imgEl ? imgEl.src : '';
            
            // Price text se number nikaalein (e.g. "From Rs. 15.00" -> 15.00)
            let price = 0;
            if (priceEl) {
                const match = priceEl.innerText.match(/Rs\.\s*([\d.]+)/);
                if (match) price = parseFloat(match[1]);
            }

            // Agar user ne quantity select ki hai (warna 1 maan lein)
            const qtyInput = card.querySelector('input[type="text"]');
            const qty = qtyInput ? parseInt(qtyInput.value) : 1;

            // Check karein ki product pehle se cart mein hai ya nahi
            const existingProduct = cart.find(item => item.name === name);
            if (existingProduct) {
                existingProduct.quantity += qty; // Agar hai toh bas quantity badhao
            } else {
                cart.push({ name, price, image, quantity: qty }); // Naya product add karo
            }

            // Updated array ko LocalStorage mein save karein
            localStorage.setItem('jelwo_cart', JSON.stringify(cart));
            updateCartBadge();
            
            alert(`${name} has been added to your cart!`);
        });
    });
});
// ==========================================
// WISHLIST LOGIC (FOR MAIN PAGE)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    const wishlistBadge = document.querySelector('.icon-wishlist span');

    // Wishlist ka badge (0) update karne ka function
    function updateWishlistBadge() {
        let wishlist = JSON.parse(localStorage.getItem('jelwo_wishlist')) || [];
        if (wishlistBadge) wishlistBadge.innerText = `(${wishlist.length})`;
    }
    updateWishlistBadge(); // Page load par counter update karein

    // Sabhi Heart (Wishlist) icons ko dhoondein
    const heartIcons = document.querySelectorAll('.icon-btn .fa-heart');

    heartIcons.forEach(icon => {
        // Icon ke parent button par click event lagayein
        const btn = icon.closest('button');
        if(!btn) return;

        btn.addEventListener('click', function(e) {
            e.preventDefault();
            let wishlist = JSON.parse(localStorage.getItem('jelwo_wishlist')) || [];
            
            // Product card find karein
            const card = this.closest('.new-jewelry-card, .Trending-jewelry-card, .Tranding-jewelry-card, .watch-shop-reels-item');
            if (!card) return;

            // Details nikaalein
            const nameEl = card.querySelector('.product-name, .reel-product-name');
            const priceEl = card.querySelector('.price, .reels-product-price');
            const imgEl = card.querySelector('img');
            
            const name = nameEl ? nameEl.innerText.trim() : 'Jewelry Item';
            const image = imgEl ? imgEl.src : '';
            
            let price = 0;
            if (priceEl) {
                const match = priceEl.innerText.match(/Rs\.\s*([\d.]+)/);
                if (match) price = parseFloat(match[1]);
            }

            // Check karein ki item pehle se wishlist mein to nahi
            const exists = wishlist.find(item => item.name === name);

            if (exists) {
                alert(`${name} is already in your wishlist!`);
            } else {
                // Naya product wishlist array me daalein
                wishlist.push({ name, price, image });
                localStorage.setItem('jelwo_wishlist', JSON.stringify(wishlist));
                
                // Heart ko bhara hua (solid) dikhayein
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
                icon.style.color = "#a88165"; 

                updateWishlistBadge();
                alert(`${name} added to your wishlist!`);
            }
        });
    });
});
