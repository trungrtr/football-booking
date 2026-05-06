/**
 * ALO BOOKING - Main JavaScript
 * Xử lý các tương tác của header và footer
 */

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // MOBILE MENU FUNCTIONALITY
    // ============================================
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    // Mở mobile menu
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Ngăn scroll trang
        });
    }

    // Đóng mobile menu
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = ''; // Cho phép scroll lại
        });
    }

    // Đóng mobile menu khi click ra ngoài
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function(e) {
            if (e.target === mobileMenu) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Đóng mobile menu khi click vào các link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ============================================
    // USER MENU FUNCTIONALITY
    // ============================================
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');

    // Toggle user dropdown trên mobile
    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.stopPropagation();
                userDropdown.style.display = userDropdown.style.display === 'block' ? 'none' : 'block';
            }
        });
    }

    // Đóng dropdown khi click ra ngoài
    document.addEventListener('click', function(e) {
        if (userMenuBtn && userDropdown && !userMenuBtn.contains(e.target)) {
            if (window.innerWidth <= 768) {
                userDropdown.style.display = 'none';
            }
        }
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    const siteHeader = document.querySelector('.site-header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            siteHeader.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
        } else {
            siteHeader.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // ACTIVE NAVIGATION LINK
    // ============================================
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // ============================================
    // FOOTER CURRENT YEAR
    // ============================================
    const copyrightElements = document.querySelectorAll('.footer-copyright p');
    copyrightElements.forEach(element => {
        const currentYear = new Date().getFullYear();
        element.innerHTML = element.innerHTML.replace(/\d{4}/, currentYear);
    });

    // ============================================
    // RESPONSIVE HANDLING
    // ============================================
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Reset user dropdown display on desktop
            if (window.innerWidth > 768) {
                if (userDropdown) {
                    userDropdown.style.display = '';
                }
            }

            // Close mobile menu on desktop
            if (window.innerWidth > 768) {
                if (mobileMenu) {
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        }, 250);
    });

    // ============================================
    // ACCESSIBILITY IMPROVEMENTS
    // ============================================
    // Keyboard navigation for mobile menu
    if (mobileMenuToggle) {
        mobileMenuToggle.setAttribute('aria-label', 'Toggle mobile menu');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');

        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // Focus trap for mobile menu
    if (mobileMenu) {
        const focusableElements = mobileMenu.querySelectorAll(
            'a, button, [tabindex]:not([tabindex="-1"])'
        );

        mobileMenu.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
                if (mobileMenuToggle) {
                    mobileMenuToggle.focus();
                    mobileMenuToggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    }

    // ============================================
    // PERFORMANCE OPTIMIZATION
    // ============================================
    // Lazy load images (nếu có)
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    console.log('🚀 Alo Booking - JavaScript loaded successfully!');
});