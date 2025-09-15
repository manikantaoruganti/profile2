// Competition-Grade Utility Functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Global Variables for Advanced Features
let particleCanvas, ctx, particles = [];
let mouse = { x: null, y: null, radius: 150 };
let animationId;
let isAnimating = false;

// Advanced Particle System Class
class Particle {
    constructor(x, y) {
        this.x = x || Math.random() * window.innerWidth;
        this.y = y || Math.random() * window.innerHeight;
        this.size = Math.random() * 4 + 1;
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * 4 - 2;
        this.originalSpeedX = this.speedX;
        this.originalSpeedY = this.speedY;
        this.color = this.getRandomColor();
        this.life = Math.random() * 200 + 200;
        this.maxLife = this.life; 
        this.opacity = Math.random() * 0.8 + 0.2;
    }
    
    getRandomColor() {
        const colors = [
            `hsl(${200 + Math.random() * 60}, 80%, ${60 + Math.random() * 20}%)`,
            `hsl(${260 + Math.random() * 40}, 80%, ${60 + Math.random() * 20}%)`,
            `hsl(${160 + Math.random() * 40}, 80%, ${60 + Math.random() * 20}%)`
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        // Mouse interaction with advanced physics
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                const force = (mouse.radius - distance) / mouse.radius;
                const angle = Math.atan2(dy, dx);
                this.speedX += Math.cos(angle) * force * 0.8;
                this.speedY += Math.sin(angle) * force * 0.8;
            }
        }
        
        // Update position
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
        
        // Boundary collision with bounce
        if (this.x < 0 || this.x > window.innerWidth) {
            this.speedX *= -0.8;
            this.x = Math.max(0, Math.min(window.innerWidth, this.x));
        }
        if (this.y < 0 || this.y > window.innerHeight) {
            this.speedY *= -0.8;
            this.y = Math.max(0, Math.min(window.innerHeight, this.y));
        }
        
        // Gradual speed normalization
        this.speedX += (this.originalSpeedX - this.speedX) * 0.02;
        this.speedY += (this.originalSpeedY - this.speedY) * 0.02;
        
        // Apply air resistance
        this.speedX *= 0.995;
        this.speedY *= 0.995;
    }
    
    draw() {
        const alpha = (this.life / this.maxLife) * this.opacity;
        ctx.save();
        ctx.globalAlpha = alpha;
        
        // Advanced particle rendering with glow
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        // Outer glow effect
        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    isDead() {
        return this.life <= 0;
    }
}

// Initialize Advanced Particle System
function initParticleSystem() {
    particleCanvas = $('#particleCanvas');
    if (!particleCanvas) return;
    
    ctx = particleCanvas.getContext('2d');
    resizeCanvas();
    
    // Create initial particle population
    const particleCount = Math.min(120, window.innerWidth / 10);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    startAnimation();
}

// Optimized Canvas Resize
function resizeCanvas() {
    if (!particleCanvas) return;
    
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
    
    // Update particle bounds
    particles.forEach(particle => {
        if (particle.x > window.innerWidth) particle.x = window.innerWidth;
        if (particle.y > window.innerHeight) particle.y = window.innerHeight;
    });
}

// High-Performance Animation Loop
function animate() {
    if (!ctx || !isAnimating) return;
    
    // Clear with fade effect for trails
    ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
    ctx.fillRect(0, 0, particleCanvas.width, particleCanvas.height);
    
    // Update and draw particles
    particles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        
        // Remove dead particles and add new ones
        if (particle.isDead()) {
            particles.splice(index, 1);
            particles.push(new Particle());
        }
    });
    
    // Draw advanced connections
    drawAdvancedConnections();
    
    animationId = requestAnimationFrame(animate);
}

// Advanced Connection System
function drawAdvancedConnections() {
    particles.forEach((particle, index) => {
        particles.slice(index + 1).forEach(otherParticle => {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 120) {
                const alpha = (120 - distance) / 120 * 0.4;
                const gradient = ctx.createLinearGradient(
                    particle.x, particle.y, otherParticle.x, otherParticle.y
                );
                gradient.addColorStop(0, particle.color);
                gradient.addColorStop(1, otherParticle.color);
                
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(otherParticle.x, otherParticle.y);
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 1.5;
                ctx.stroke();
                ctx.restore();
            }
        });
    });
}

// Advanced Mouse Tracking
function initMouseTracking() {
    let mouseTimeout;
    
    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        
        // Add particles on mouse movement
        if (Math.random() < 0.3) {
            particles.push(new Particle(e.clientX, e.clientY));
        }
        
        // Clear mouse timeout
        clearTimeout(mouseTimeout);
        mouseTimeout = setTimeout(() => {
            mouse.x = null;
            mouse.y = null;
        }, 3000);
    });
    
    document.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    document.addEventListener('click', (e) => {
        // Burst effect on click
        for (let i = 0; i < 5; i++) {
            particles.push(new Particle(e.clientX, e.clientY));
        }
    });
}

// Advanced Navigation System
function initNavigation() {
    const navbar = $('#navbar');
    const navToggle = $('#nav-toggle');
    const navMenu = $('#nav-menu');
    const navLinks = $$('.nav-link');
    
    let lastScrollY = window.scrollY;
    let scrollTimer;
    
    // Advanced navbar scroll effects
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Clear previous timer
        clearTimeout(scrollTimer);
        
        // Add scrolled class
        if (currentScrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll direction
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
        
        // Debounce scroll handling
        scrollTimer = setTimeout(() => {
            updateActiveSection();
        }, 10);
    });
    
    // Mobile menu toggle with animation
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }
    
    // Advanced smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = $(targetId);
            
            if (targetSection) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;
                
                // Smooth scroll with easing
                smoothScrollTo(targetPosition, 1000);
                
                // Close mobile menu
                if (navMenu.classList.contains('active')) {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
                
                // Update active link
                updateActiveNavLink(link);
            }
        });
    });
    
    function updateActiveSection() {
        const sections = $$('section[id]');
        const navHeight = navbar.offsetHeight;
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    function updateActiveNavLink(activeLink) {
        navLinks.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
    }
    
    function smoothScrollTo(targetY, duration) {
        const startY = window.scrollY;
        const difference = targetY - startY;
        const startTime = performance.now();
        
        function step() {
            const elapsed = performance.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = easeInOutCubic(progress);
            
            window.scrollTo(0, startY + difference * ease);
            
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }
        
        requestAnimationFrame(step);
    }
    
    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }
}

// Advanced Skills Animation System
function initSkillsAnimation() {
    const skillBars = $$('.skill-progress');
    const skillsSection = $('#skills');
    
    if (!skillsSection) return;
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach((bar, index) => {
                    const width = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = width + '%';
                        bar.style.opacity = '1';
                    }, index * 150); // Staggered animation
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    skillsObserver.observe(skillsSection);
}

// Advanced Counter Animation System
function initCounterAnimation() {
    const counters = $$('.achievement-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2500;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                counter.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                setTimeout(() => {
                    animateCounter(counter);
                }, Math.random() * 500);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.7 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Advanced Project Filtering System
function initProjectFiltering() {
    const filterButtons = $$('.filter-btn');
    const projectCards = $$('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter projects with smooth animation
            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                const shouldShow = filter === 'all' || categories.includes(filter);
                
                if (shouldShow) {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    card.classList.remove('hidden');
                    
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
}

// Professional Contact Form System
function initContactForm() {
    const form = $('#contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Advanced validation
        const validation = validateForm(data);
        if (!validation.isValid) {
            showNotification(validation.message, 'error');
            return;
        }
        
        // Simulate form submission with loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Advanced form submission simulation
        setTimeout(() => {
            showNotification(
                'Message sent successfully! I\'ll get back to you within 24 hours.', 
                'success'
            );
            form.reset();
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Add success animation
            form.classList.add('form-success');
            setTimeout(() => form.classList.remove('form-success'), 2000);
        }, 2000);
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            clearFieldError(input);
        });
    });
}

// Advanced Form Validation
function validateForm(data) {
    if (!data.name || data.name.trim().length < 2) {
        return { isValid: false, message: 'Please enter a valid name (at least 2 characters).' };
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        return { isValid: false, message: 'Please enter a valid email address.' };
    }
    
    if (!data.subject || data.subject.trim().length < 5) {
        return { isValid: false, message: 'Please enter a subject (at least 5 characters).' };
    }
    
    if (!data.message || data.message.trim().length < 10) {
        return { isValid: false, message: 'Please enter a message (at least 10 characters).' };
    }
    
    return { isValid: true };
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let message = '';
    
    switch (field.type) {
        case 'email':
            isValid = isValidEmail(value);
            message = 'Please enter a valid email address.';
            break;
        case 'text':
            isValid = value.length >= 2;
            message = 'This field must be at least 2 characters long.';
            break;
        default:
            isValid = value.length >= 5;
            message = 'This field must be at least 5 characters long.';
    }
    
    if (!isValid) {
        showFieldError(field, message);
    } else {
        clearFieldError(field);
    }
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = 'var(--error-color)';
    errorDiv.style.fontSize = '0.85rem';
    errorDiv.style.marginTop = '0.5rem';
    
    field.parentNode.appendChild(errorDiv);
    field.style.borderColor = 'var(--error-color)';
}

function clearFieldError(field) {
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
    field.style.borderColor = '';
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Advanced Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">
                <i class="fas fa-${getNotificationIcon(type)}"></i>
            </div>
            <div class="notification-text">
                <h4>${getNotificationTitle(type)}</h4>
                <p>${message}</p>
            </div>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Advanced notification styling
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--glass-bg);
        backdrop-filter: blur(24px);
        border: 1px solid var(--glass-border);
        border-radius: var(--radius-lg);
        padding: 1.5rem;
        color: var(--text-primary);
        box-shadow: var(--glass-shadow);
        z-index: var(--z-tooltip);
        transform: translateX(400px);
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 420px;
        min-width: 320px;
        opacity: 0;
    `;
    
    // Type-specific styling
    if (type === 'success') {
        notification.style.borderColor = 'var(--success-color)';
    } else if (type === 'error') {
        notification.style.borderColor = 'var(--error-color)';
    } else if (type === 'warning') {
        notification.style.borderColor = 'var(--warning-color)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    });
    
    // Auto remove
    const autoRemoveTimer = setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoRemoveTimer);
        removeNotification(notification);
    });
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-triangle';
        case 'warning': return 'exclamation-circle';
        default: return 'info-circle';
    }
}

function getNotificationTitle(type) {
    switch (type) {
        case 'success': return 'Success!';
        case 'error': return 'Error';
        case 'warning': return 'Warning';
        default: return 'Info';
    }
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    notification.style.opacity = '0';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 400);
}

// Advanced Floating Action Button
function initFloatingActionButton() {
    const fab = $('#scrollTopBtn');
    
    if (!fab) return;
    
    let fabTimer;
    
    window.addEventListener('scroll', () => {
        clearTimeout(fabTimer);
        
        fabTimer = setTimeout(() => {
            if (window.scrollY > 800) {
                fab.classList.add('visible');
            } else {
                fab.classList.remove('visible');
            }
        }, 100);
    });
    
    fab.addEventListener('click', () => {
        // Advanced smooth scroll to top
        const duration = 1000;
        const start = window.scrollY;
        const startTime = performance.now();
        
        function scrollStep() {
            const elapsed = performance.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = easeOutCubic(progress);
            
            window.scrollTo(0, start * (1 - ease));
            
            if (progress < 1) {
                requestAnimationFrame(scrollStep);
            }
        }
        
        requestAnimationFrame(scrollStep);
    });
    
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
}

// Performance Optimizations
function initPerformanceOptimizations() {
    // Intersection Observer for lazy loading
    const lazyImages = $$('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    }, { rootMargin: '50px' });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // Prefetch critical resources
    const prefetchLinks = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap'
    ];
    
    prefetchLinks.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        document.head.appendChild(link);
    });
}

// Advanced Keyboard Navigation
function initKeyboardNavigation() {
    let keyboardUser = false;
    
    document.addEventListener('keydown', (e) => {
        keyboardUser = true;
        document.body.classList.add('using-keyboard');
        
        // ESC key functionality
        if (e.key === 'Escape') {
            const navMenu = $('#nav-menu');
            const navToggle = $('#nav-toggle');
            
            if (navMenu && navMenu.classList.contains('active')) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        }
        
        // Quick navigation shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'h':
                    e.preventDefault();
                    $('a[href="#home"]').click();
                    break;
                case 'p':
                    e.preventDefault();
                    $('a[href="#projects"]').click();
                    break;
                case 'c':
                    e.preventDefault();
                    $('a[href="#contact"]').click();
                    break;
            }
        }
    });
    
    document.addEventListener('mousedown', () => {
        if (keyboardUser) {
            keyboardUser = false;
            document.body.classList.remove('using-keyboard');
        }
    });
}

// Advanced Error Handling and Analytics
function initErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('Global error:', e.error);
        // Could send to analytics service
        trackError('JavaScript Error', e.error.message, e.filename);
    });
    
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled promise rejection:', e.reason);
        trackError('Promise Rejection', e.reason);
    });
    
    function trackError(type, message, file = 'unknown') {
        // Analytics placeholder - could integrate with Google Analytics, etc.
        if (typeof gtag !== 'undefined') {
            gtag('event', 'exception', {
                description: `${type}: ${message}`,
                fatal: false
            });
        }
    }
}

// Animation Control Functions
function startAnimation() {
    if (!isAnimating) {
        isAnimating = true;
        animate();
    }
}

function stopAnimation() {
    isAnimating = false;
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
}

// Page Visibility API for Performance
function initPageVisibility() {
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Pause animations when tab is not visible
            stopAnimation();
        } else {
            // Resume animations when tab becomes visible
            startAnimation();
        }
    });
}

// Theme System (Future Enhancement)
function initThemeSystem() {
    // This can be expanded for light/dark theme toggle
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme based on user preference
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    
    // Optional theme toggle implementation
    const themeToggle = $('#theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

// Advanced Scroll Animations
function initScrollAnimations() {
    const animateOnScroll = $$('[data-animate]');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animateOnScroll.forEach(element => {
        scrollObserver.observe(element);
    });
}

// Main Initialization Function
function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
        return;
    }
    
    try {
        // Initialize all components in order
        initParticleSystem();
        initMouseTracking();
        initNavigation();
        initSkillsAnimation();
        initCounterAnimation();
        initProjectFiltering();
        initContactForm();
        initFloatingActionButton();
        initScrollAnimations();
        initPerformanceOptimizations();
        initThemeSystem();
        initKeyboardNavigation();
        initErrorHandling();
        initPageVisibility();
        
        // Initialize AOS (Animate On Scroll)
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-out-cubic',
                once: true,
                offset: 100,
                delay: 0
            });
        }
        
        console.log('🚀 Portfolio initialized successfully!');
        
    } catch (error) {
        console.error('❌ Error initializing portfolio:', error);
    }
}

// Handle window resize with debouncing
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        resizeCanvas();
        
        // Re-initialize particle system if window size changed significantly
        const newParticleCount = Math.min(120, window.innerWidth / 10);
        if (Math.abs(particles.length - newParticleCount) > 20) {
            particles.length = 0;
            for (let i = 0; i < newParticleCount; i++) {
                particles.push(new Particle());
            }
        }
    }, 250);
});

// Expose debug functions globally for development
window.portfolioDebug = {
    particles,
    mouse,
    reinitParticles: () => {
        particles.length = 0;
        initParticleSystem();
    },
    showNotification,
    startAnimation,
    stopAnimation,
    getStats: () => ({
        particles: particles.length,
        isAnimating,
        mousePosition: mouse,
        performance: {
            memory: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB' : 'N/A'
        }
    })
};

// Start the application
init();
