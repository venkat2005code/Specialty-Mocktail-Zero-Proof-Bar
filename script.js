document.addEventListener('DOMContentLoaded', () => {
    // Active Navigation Link Highlighting
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
            
            // Also highlight parent if it's inside a dropdown
            const parentDropdown = link.closest('.dropdown');
            if (parentDropdown) {
                const parentLink = parentDropdown.querySelector('a');
                if (parentLink) {
                    parentLink.classList.add('active');
                }
            }
        }
    });

    const dirToggleBtn = document.getElementById('dir-toggle');
    const htmlElement = document.documentElement;

    // The user requested: "Display only the active mode in the RTL/LTR toggle — show 'LTR' when in LTR mode and 'RTL' when in RTL mode."
    // Initialize text based on current dir
    updateToggleText();

    dirToggleBtn.addEventListener('click', () => {
        const currentDir = htmlElement.getAttribute('dir');
        
        if (currentDir === 'ltr') {
            htmlElement.setAttribute('dir', 'rtl');
        } else {
            htmlElement.setAttribute('dir', 'ltr');
        }
        
        updateToggleText();
    });

    function updateToggleText() {
        const currentDir = htmlElement.getAttribute('dir');
        if (currentDir === 'ltr') {
            dirToggleBtn.textContent = 'LTR';
            dirToggleBtn.setAttribute('aria-label', 'Current mode is LTR, click to switch to RTL');
        } else {
            dirToggleBtn.textContent = 'RTL';
            dirToggleBtn.setAttribute('aria-label', 'Current mode is RTL, click to switch to LTR');
        }
    }

    // Theme Toggle Logic
    const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
    const isLightMode = htmlElement.classList.contains('light-mode');
    
    const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: block;"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: block;"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

    // Initialize buttons
    themeToggleBtns.forEach(btn => {
        btn.innerHTML = isLightMode ? moonIcon : sunIcon;
        btn.addEventListener('click', () => {
            htmlElement.classList.toggle('light-mode');
            const newIsLight = htmlElement.classList.contains('light-mode');
                        localStorage.setItem('theme', newIsLight ? 'light' : 'dark');
            
            if (typeof window.updateChartColors === 'function') {
                window.updateChartColors(newIsLight);
            }

            
            // Sync all buttons on the page
            document.querySelectorAll('.theme-toggle-btn').forEach(b => {
                b.innerHTML = newIsLight ? moonIcon : sunIcon;
            });
        });
    });

    // Hamburger Menu Logic
    const hamburgerBtn = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburgerBtn.classList.toggle('active'); // optional, for animating icon if needed later
        });
    }
});
