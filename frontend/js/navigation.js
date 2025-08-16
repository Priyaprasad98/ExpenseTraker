/**
 * Navigation and Mobile Menu Management
 */

class Navigation {
    constructor() {
        // Navigation elements
        this.menuBtn = document.getElementById('menuBtn');
        this.mobileMenu = document.getElementById('mobileMenu');
        this.menuIcon = this.menuBtn?.querySelector('i');

        // Initialize event listeners
        this.initializeEventListeners();
    }

    /**
     * Initialize all event listeners for navigation
     */
    initializeEventListeners() {
        if (this.menuBtn && this.mobileMenu) {
            // Toggle menu on hamburger click
            this.menuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMenu();
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!this.mobileMenu.contains(e.target) && !this.menuBtn.contains(e.target)) {
                    this.closeMenu();
                }
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.closeMenu();
                }
            });

            // Handle window resize
            window.addEventListener('resize', () => {
                if (window.innerWidth >= 1024) { // lg breakpoint
                    this.mobileMenu.classList.remove('hidden');
                }
            });
        }
    }

    /**
     * Toggle mobile menu visibility
     */
    toggleMenu() {
        this.mobileMenu.classList.toggle('hidden');
        this.updateMenuIcon();
    }

    /**
     * Close mobile menu
     */
    closeMenu() {
        if (!this.mobileMenu.classList.contains('hidden')) {
            this.mobileMenu.classList.add('hidden');
            this.updateMenuIcon();
        }
    }

    /**
     * Update hamburger menu icon based on menu state
     */
    updateMenuIcon() {
        if (this.menuIcon) {
            const iconType = this.mobileMenu.classList.contains('hidden') ? 'menu' : 'x';
            this.menuIcon.setAttribute('data-feather', iconType);
            feather.replace();
        }
    }
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Feather icons
    feather.replace();
    
    // Initialize navigation
    new Navigation();
});
