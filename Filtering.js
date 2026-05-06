
document.addEventListener("DOMContentLoaded", function () {
    // --- NAVBAR INTERACTION LOGIC (from Java.js) ---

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

    // =========================================
    // COUNTDOWN TIMER LOGIC
    // =========================================
    function updateTimers() {
        const timers = document.querySelectorAll('.new-jewelry-timer');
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

    // =========================================
    // QUANTITY +/- BUTTONS
    // =========================================
    document.querySelectorAll('.plus-minus').forEach(function(container) {
        const minusBtn = container.querySelector('.qty-btn:first-child');
        const plusBtn = container.querySelector('.qty-btn:last-child');
        const input = container.querySelector('input');

        if (minusBtn && plusBtn && input) {
            minusBtn.addEventListener('click', function(e) {
                e.preventDefault();
                let val = parseInt(input.value) || 1;
                if (val > 1) input.value = val - 1;
            });
            plusBtn.addEventListener('click', function(e) {
                e.preventDefault();
                let val = parseInt(input.value) || 1;
                input.value = val + 1;
            });
        }
    });

    // =========================================
    // FILTERING LOGIC
    // =========================================
    const productCards = document.querySelectorAll('#productGrid .new-jewelry-card');
    const productCountEl = document.getElementById('productCount');
    const noResultsEl = document.getElementById('noResults');

    // --- Category Filter ---
    const categoryCheckboxes = document.querySelectorAll('#categoryList input[type="checkbox"]');

    // --- Availability Filter ---
    const availCheckboxes = document.querySelectorAll('.availability-block input[type="checkbox"]');
    const availSelectedCountEl = document.getElementById('availSelectedCount');
    const availResetBtn = document.getElementById('availReset');

    // --- Price Range Filter ---
    const rangeMin = document.getElementById('rangeMin');
    const rangeMax = document.getElementById('rangeMax');
    const inputMin = document.getElementById('inputMin');
    const inputMax = document.getElementById('inputMax');
    const sliderTrack = document.getElementById('sliderTrack');
    const priceResetBtn = document.getElementById('priceReset');

    // --- Color Filter ---
    const colorItems = document.querySelectorAll('#colorGrid .color-item');
    const colorSelectedCountEl = document.getElementById('colorSelectedCount');
    const colorResetBtn = document.getElementById('colorReset');

    // --- Sort ---
    const sortSelect = document.getElementById('sortby');

    // --- View Toggle ---
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const productGrid = document.getElementById('productGrid');

    // Active filters state
    let activeCategories = [];
    let activeAvailability = [];
    let activeColors = [];
    let priceRange = { min: 0, max: 28 };

    // =========================================
    // PRICE SLIDER — Track Update
    // =========================================
    function updateSliderTrack() {
        const min = parseInt(rangeMin.value);
        const max = parseInt(rangeMax.value);
        const totalRange = parseInt(rangeMin.max);
        const leftPercent = (min / totalRange) * 100;
        const rightPercent = (max / totalRange) * 100;
        sliderTrack.style.background = `linear-gradient(to right, #ddd ${leftPercent}%, #222 ${leftPercent}%, #222 ${rightPercent}%, #ddd ${rightPercent}%)`;
    }

    // Slider input events
    if (rangeMin && rangeMax) {
        rangeMin.addEventListener('input', function () {
            let minVal = parseInt(rangeMin.value);
            let maxVal = parseInt(rangeMax.value);
            if (minVal > maxVal) {
                rangeMin.value = maxVal;
                minVal = maxVal;
            }
            inputMin.value = minVal;
            priceRange.min = minVal;
            updateSliderTrack();
            applyFilters();
        });

        rangeMax.addEventListener('input', function () {
            let minVal = parseInt(rangeMin.value);
            let maxVal = parseInt(rangeMax.value);
            if (maxVal < minVal) {
                rangeMax.value = minVal;
                maxVal = minVal;
            }
            inputMax.value = maxVal;
            priceRange.max = maxVal;
            updateSliderTrack();
            applyFilters();
        });
    }

    // Number input events
    if (inputMin && inputMax) {
        inputMin.addEventListener('change', function () {
            let val = parseInt(inputMin.value) || 0;
            if (val < 0) val = 0;
            if (val > parseInt(inputMax.value)) val = parseInt(inputMax.value);
            inputMin.value = val;
            rangeMin.value = val;
            priceRange.min = val;
            updateSliderTrack();
            applyFilters();
        });

        inputMax.addEventListener('change', function () {
            let val = parseInt(inputMax.value) || 28;
            if (val > 28) val = 28;
            if (val < parseInt(inputMin.value)) val = parseInt(inputMin.value);
            inputMax.value = val;
            rangeMax.value = val;
            priceRange.max = val;
            updateSliderTrack();
            applyFilters();
        });
    }

    // Price Reset
    if (priceResetBtn) {
        priceResetBtn.addEventListener('click', function (e) {
            e.preventDefault();
            rangeMin.value = 0;
            rangeMax.value = 28;
            inputMin.value = 0;
            inputMax.value = 28;
            priceRange = { min: 0, max: 28 };
            updateSliderTrack();
            applyFilters();
        });
    }

    // =========================================
    // CATEGORY FILTER
    // =========================================
    categoryCheckboxes.forEach(function (cb) {
        cb.addEventListener('change', function () {
            activeCategories = [];
            categoryCheckboxes.forEach(function (box) {
                if (box.checked) {
                    activeCategories.push(box.getAttribute('data-category'));
                }
            });
            applyFilters();
        });
    });

    // =========================================
    // AVAILABILITY FILTER
    // =========================================
    availCheckboxes.forEach(function (cb) {
        cb.addEventListener('change', function () {
            activeAvailability = [];
            let count = 0;
            availCheckboxes.forEach(function (box) {
                if (box.checked) {
                    activeAvailability.push(box.getAttribute('data-availability'));
                    count++;
                }
            });
            if (availSelectedCountEl) {
                availSelectedCountEl.textContent = count + ' selected';
            }
            applyFilters();
        });
    });

    // Availability Reset
    if (availResetBtn) {
        availResetBtn.addEventListener('click', function (e) {
            e.preventDefault();
            availCheckboxes.forEach(function (cb) { cb.checked = false; });
            activeAvailability = [];
            if (availSelectedCountEl) availSelectedCountEl.textContent = '0 selected';
            applyFilters();
        });
    }

    // =========================================
    // COLOR FILTER
    // =========================================
    colorItems.forEach(function (item) {
        item.addEventListener('click', function () {
            item.classList.toggle('active');
            activeColors = [];
            let count = 0;
            colorItems.forEach(function (ci) {
                if (ci.classList.contains('active')) {
                    activeColors.push(ci.getAttribute('data-color-name'));
                    count++;
                }
            });
            if (colorSelectedCountEl) {
                colorSelectedCountEl.textContent = count + ' selected';
            }
            applyFilters();
        });
    });

    // Color Reset
    if (colorResetBtn) {
        colorResetBtn.addEventListener('click', function (e) {
            e.preventDefault();
            colorItems.forEach(function (ci) { ci.classList.remove('active'); });
            activeColors = [];
            if (colorSelectedCountEl) colorSelectedCountEl.textContent = '0 selected';
            applyFilters();
        });
    }

    // =========================================
    // SORTING
    // =========================================
    if (sortSelect) {
        sortSelect.addEventListener('change', function () {
            applyFilters();
        });
    }

    // =========================================
    // VIEW TOGGLE (Grid / List)
    // =========================================
    if (gridViewBtn && listViewBtn && productGrid) {
        gridViewBtn.addEventListener('click', function () {
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
            productGrid.style.gridTemplateColumns = '';
        });

        listViewBtn.addEventListener('click', function () {
            listViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
            productGrid.style.gridTemplateColumns = '1fr';
        });
    }

    // =========================================
    // MASTER FILTER FUNCTION
    // =========================================
    function applyFilters() {
        let visibleCount = 0;

        productCards.forEach(function (card) {
            let show = true;

            // -- Category Filter --
            if (activeCategories.length > 0) {
                const cardCategories = (card.getAttribute('data-category') || '').split(',');
                const matchCategory = activeCategories.some(function (cat) {
                    return cardCategories.includes(cat);
                });
                if (!matchCategory) show = false;
            }

            // -- Availability Filter --
            if (show && activeAvailability.length > 0) {
                const cardAvail = card.getAttribute('data-availability') || '';
                if (!activeAvailability.includes(cardAvail)) show = false;
            }

            // -- Price Filter --
            if (show) {
                const cardPrice = parseFloat(card.getAttribute('data-price')) || 0;
                if (cardPrice < priceRange.min || cardPrice > priceRange.max) {
                    show = false;
                }
            }

            // -- Color Filter --
            if (show && activeColors.length > 0) {
                const cardColors = (card.getAttribute('data-color') || '').split(',');
                const matchColor = activeColors.some(function (color) {
                    return cardColors.includes(color);
                });
                if (!matchColor) show = false;
            }

            // Apply visibility
            if (show) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Update product count
        if (productCountEl) {
            productCountEl.textContent = visibleCount + ' product' + (visibleCount !== 1 ? 's' : '');
        }

        // Show/hide no results
        if (noResultsEl) {
            noResultsEl.style.display = visibleCount === 0 ? 'block' : 'none';
        }

        // Apply sorting to visible cards
        applySorting();
    }

    // =========================================
    // SORTING FUNCTION  
    // =========================================
    function applySorting() {
        if (!sortSelect || !productGrid) return;

        const sortValue = sortSelect.value;
        const cards = Array.from(productGrid.querySelectorAll('.new-jewelry-card:not(.hidden)'));

        cards.sort(function (a, b) {
            const nameA = (a.querySelector('.product-name') || {}).textContent || '';
            const nameB = (b.querySelector('.product-name') || {}).textContent || '';
            const priceA = parseFloat(a.getAttribute('data-price')) || 0;
            const priceB = parseFloat(b.getAttribute('data-price')) || 0;

            switch (sortValue) {
                case 'az':
                    return nameA.localeCompare(nameB);
                case 'za':
                    return nameB.localeCompare(nameA);
                case 'price-low':
                    return priceA - priceB;
                case 'price-high':
                    return priceB - priceA;
                default:
                    return 0;
            }
        });

        // Re-append sorted cards
        cards.forEach(function (card) {
            productGrid.appendChild(card);
        });

        // Also re-append hidden cards at the end
        const hiddenCards = Array.from(productGrid.querySelectorAll('.new-jewelry-card.hidden'));
        hiddenCards.forEach(function (card) {
            productGrid.appendChild(card);
        });
    }

    // Initialize slider track on load
    updateSliderTrack();
});
