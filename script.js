// Elements
        const menuBtn = document.getElementById('menuBtn');
        const sideMenu = document.getElementById('sideMenu');
        const closeMenu = document.getElementById('closeMenu');
        const overlay = document.getElementById('overlay');
        const mobileSearchBtn = document.getElementById('mobileSearchBtn');
        const mobileSearch = document.getElementById('mobileSearch');
        const closeSearch = document.getElementById('closeSearch');
        const loginToggle = document.getElementById('loginToggle');

        // Open Side Menu
        menuBtn.addEventListener('click', () => {
            sideMenu.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        // Close Side Menu
        function closeSideMenu() {
            sideMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        closeMenu.addEventListener('click', closeSideMenu);
        overlay.addEventListener('click', closeSideMenu);

        // Mobile Search
        mobileSearchBtn.addEventListener('click', () => {
            mobileSearch.classList.add('active');
        });

        closeSearch.addEventListener('click', () => {
            mobileSearch.classList.remove('active');
        });

        // Login Toggle
        loginToggle.addEventListener('click', () => {
            loginToggle.classList.toggle('active');
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeSideMenu();
                mobileSearch.classList.remove('active');
            }
        });

        // Close mobile search when clicking outside
        document.addEventListener('click', (e) => {
            if (mobileSearch.classList.contains('active') && 
                !mobileSearch.contains(e.target) && 
                e.target !== mobileSearchBtn) {
                mobileSearch.classList.remove('active');
            }
        });