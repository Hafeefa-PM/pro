// Portfolio Interactive Features
class Portfolio {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupAnimations();
        this.setupThemeToggle();
        this.setupSmoothScrolling();
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Scroll to top button
        const scrollToTopBtn = document.querySelector('.scroll-to-top');
        if (scrollToTopBtn) {
            scrollToTopBtn.addEventListener('click', () => this.scrollToTop());
        }

        // Navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // CTA buttons
        const ctaButtons = document.querySelectorAll('.btn');
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => this.handleCTAClick(e));
        });

        // Window events
        window.addEventListener('scroll', () => this.handleScroll());
        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('load', () => this.handleLoad());
    }

    setupScrollEffects() {
        // Scroll-triggered animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.hero-content, .social-links, .made-with');
        animatedElements.forEach(el => observer.observe(el));
    }

    setupAnimations() {
        // Add stagger animation to navigation items
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach((link, index) => {
            link.style.animationDelay = `${index * 0.1}s`;
            link.classList.add('slide-in-left');
        });

        // Add animation to CTA buttons
        const ctaButtons = document.querySelectorAll('.btn');
        ctaButtons.forEach((button, index) => {
            button.style.animationDelay = `${0.3 + index * 0.1}s`;
            button.classList.add('slide-in-right');
        });

        // Typing animation for subtitle
        this.typeWriter();
    }

    typeWriter() {
        const element = document.querySelector('.hero-subtitle');
        if (!element) return;

        const text = element.textContent;
        element.textContent = '';
        element.style.opacity = '1';

        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, 100);
    }

    setupThemeToggle() {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
            this.updateThemeIcon(savedTheme);
        } else if (prefersDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
            this.updateThemeIcon('dark');
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon(newTheme);
        
        // Add animation class for smooth transition
        document.body.classList.add('theme-transition');
        setTimeout(() => {
            document.body.classList.remove('theme-transition');
        }, 300);
    }

    updateThemeIcon(theme) {
        const themeToggle = document.querySelector('.theme-toggle i');
        if (themeToggle) {
            themeToggle.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    setupSmoothScrolling() {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    handleNavClick(e) {
        // Update active nav state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        e.target.classList.add('active');

        // Add click animation
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }

    handleCTAClick(e) {
        const button = e.currentTarget;
        
        // Add click effect
        button.style.transform = 'translateY(-2px) scale(0.98)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);

        // Handle specific button actions
        if (button.textContent.includes('View My Work')) {
            // Scroll to projects section (if it exists)
            const projectsSection = document.querySelector('#projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (button.textContent.includes('Download Resume')) {
            // Trigger resume download
            this.downloadResume();
        }
    }

    downloadResume() {
        // Create a temporary link for download
        // In a real scenario, you'd have an actual resume file
        const link = document.createElement('a');
        link.href = '#'; // Replace with actual resume file path
        link.download = 'Hafeefa_Resume.pdf';
        
        // Show download notification
        this.showNotification('Resume download would start here!', 'info');
    }

    handleScroll() {
        const scrollY = window.scrollY;
        const scrollToTopBtn = document.querySelector('.scroll-to-top');
        
        // Show/hide scroll to top button
        if (scrollToTopBtn) {
            if (scrollY > 400) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        }

        // Update header background on scroll
        const header = document.querySelector('.header');
        if (header) {
            if (scrollY > 50) {
                header.style.background = 'rgba(253, 252, 255, 0.98)';
                header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(253, 252, 255, 0.95)';
                header.style.boxShadow = 'none';
            }
        }

        // Parallax effect for hero background
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            const parallaxSpeed = 0.5;
            heroSection.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
        }
    }

    handleResize() {
        // Handle responsive navigation on resize
        this.updateNavigationVisibility();
    }

    handleLoad() {
        // Add loaded class for animations
        document.body.classList.add('loaded');
        
        // Initialize any load-dependent features
        this.initializeLoadDependentFeatures();
    }

    updateNavigationVisibility() {
        const navigation = document.querySelector('.navigation');
        const windowWidth = window.innerWidth;
        
        if (navigation) {
            if (windowWidth <= 768) {
                navigation.style.display = 'none';
            } else {
                navigation.style.display = 'flex';
            }
        }
    }

    initializeLoadDependentFeatures() {
        // Add any features that need to wait for full page load
        this.preloadImages();
    }

    preloadImages() {
        // Preload any critical images
        const imagesToPreload = [
            // Add any image URLs here
        ];

        imagesToPreload.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 20px',
            background: type === 'success' ? '#10b981' : '#3b82f6',
            color: 'white',
            borderRadius: '8px',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after delay
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Utility methods
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
}

// Enhanced scroll handling with throttling
const portfolio = new Portfolio();

// Override scroll handler with throttled version
const originalHandleScroll = portfolio.handleScroll.bind(portfolio);
portfolio.handleScroll = portfolio.throttle(originalHandleScroll, 16); // ~60fps

// Add CSS for theme transition
const themeTransitionCSS = `
.theme-transition * {
    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease !important;
}
`;

const style = document.createElement('style');
style.textContent = themeTransitionCSS;
document.head.appendChild(style);

// Add loading states
document.addEventListener('DOMContentLoaded', () => {
    // Remove any loading classes
    document.body.classList.remove('loading');
    
    // Add entrance animations
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 500);
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`Portfolio loaded in ${loadTime.toFixed(2)}ms`);
    });
}

// Service Worker registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js');
    });
}