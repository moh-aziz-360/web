// Loading screen
window.addEventListener('load', function() {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1500);
});

// Simple theme toggle
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    
    // Toggle theme on click
    themeToggle.addEventListener('click', function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const newTheme = isDark ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });
});

// Header scroll effect
let ticking = false;
function updateHeader() {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    ticking = false;
}

window.addEventListener('scroll', function() {
    if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
    }
});

// Mobile menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileMenuBtn.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    this.classList.toggle('active');
});

navMenu.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') {
        navMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 50;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Portfolio filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                item.style.opacity = '0';
                setTimeout(() => {
                    item.style.opacity = '1';
                }, 100);
            } else {
                item.style.opacity = '0';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Testimonial slider
let currentSlide = 0;
let testimonialCards = [];
let navDots = [];
let autoSlideInterval;

function initTestimonialSlider() {
    testimonialCards = document.querySelectorAll('.testimonial-card');
    navDots = document.querySelectorAll('.nav-dot');
    
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            resetAutoSlide();
        });
    });
    
    document.querySelector('.testimonial-prev').addEventListener('click', () => {
        currentSlide = currentSlide === 0 ? testimonialCards.length - 1 : currentSlide - 1;
        showSlide(currentSlide);
        resetAutoSlide();
    });
    
    document.querySelector('.testimonial-next').addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        showSlide(currentSlide);
        resetAutoSlide();
    });
    
    startAutoSlide();
}

function showSlide(index) {
    testimonialCards.forEach((card, i) => {
        if (i === index) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
    
    navDots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    showSlide(currentSlide);
}

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 6000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        faqItems.forEach(faq => faq.classList.remove('active'));
        
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Service modals
const serviceCards = document.querySelectorAll('.service-card');
const serviceModal = document.getElementById('serviceModal');
const modalClose = document.getElementById('modalClose');

const serviceData = {
    'ui-ux': {
        icon: '🎨',
        title: 'UI/UX Design',
        price: 'From $500',
        description: 'Create beautiful, intuitive designs that provide exceptional user experiences and drive engagement across all devices and platforms.',
        features: [
            'User Research & Analysis',
            'Wireframing & Prototyping',
            'Visual Design & Branding',
            'Responsive Design',
            'Usability Testing',
            'Design System Creation'
        ]
    },
    'web-dev': {
        icon: '💻',
        title: 'Web Development',
        price: 'From $1,200',
        description: 'Custom websites built with cutting-edge technologies, optimized for performance, security, and scalability.',
        features: [
            'Custom Website Development',
            'E-commerce Solutions',
            'Content Management Systems',
            'API Integration',
            'Performance Optimization',
            'SEO Implementation'
        ]
    },
    'mobile-apps': {
        icon: '📱',
        title: 'Mobile Applications',
        price: 'From $2,000',
        description: 'Native and cross-platform mobile applications that deliver seamless experiences on iOS and Android devices.',
        features: [
            'iOS App Development',
            'Android App Development',
            'Cross-platform Solutions',
            'App Store Optimization',
            'Push Notifications',
            'Offline Functionality'
        ]
    },
    'branding': {
        icon: '🎯',
        title: 'Brand Identity',
        price: 'From $800',
        description: 'Complete branding solutions including logo design, brand guidelines, and marketing materials.',
        features: [
            'Logo Design',
            'Brand Guidelines',
            'Marketing Materials',
            'Social Media Graphics',
            'Print Design',
            'Digital Illustrations'
        ]
    },
    'graphic-design': {
        icon: '🎨',
        title: 'Graphic Design',
        price: 'From $400',
        description: 'Creative visual designs including logos, branding materials, marketing collateral, and digital graphics.',
        features: [
            'Logo Design',
            'Brand Identity',
            'Marketing Materials',
            'Social Media Graphics',
            'Print Design',
            'Digital Illustrations'
        ]
    },
    'support': {
        icon: '🔧',
        title: 'Maintenance & Support',
        price: 'From $200/mo',
        description: 'Ongoing maintenance and support to keep your digital assets running smoothly and securely.',
        features: [
            '24/7 Monitoring',
            'Regular Updates',
            'Security Management',
            'Backup Solutions',
            'Bug Fixes',
            'Performance Monitoring'
        ]
    }
};

serviceCards.forEach(card => {
    const serviceBtn = card.querySelector('.service-btn');
    serviceBtn.addEventListener('click', function() {
        const serviceType = card.getAttribute('data-service');
        const data = serviceData[serviceType];
        
        if (data) {
            document.getElementById('modalIcon').textContent = data.icon;
            document.getElementById('modalTitle').textContent = data.title;
            document.getElementById('modalPrice').textContent = data.price;
            document.getElementById('modalDescription').textContent = data.description;
            
            const modalFeatures = document.getElementById('modalFeatures');
            modalFeatures.innerHTML = '';
            data.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                modalFeatures.appendChild(li);
            });
            
            serviceModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

modalClose.addEventListener('click', function() {
    serviceModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

serviceModal.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-backdrop')) {
        serviceModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Quote modal functionality
const quoteModal = document.getElementById('quoteModal');
const quoteModalClose = document.getElementById('quoteModalClose');
const quoteForm = document.getElementById('quoteForm');
let currentServiceForQuote = '';

// Handle quote button clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-quote')) {
        const serviceTitle = document.getElementById('modalTitle').textContent;
        currentServiceForQuote = serviceTitle;
        document.getElementById('quoteService').value = serviceTitle;
        
        serviceModal.classList.remove('active');
        quoteModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
});

quoteModalClose.addEventListener('click', function() {
    quoteModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

quoteModal.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-backdrop')) {
        quoteModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Quote form submission
quoteForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'flex';
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const service = formData.get('service');
    const budget = formData.get('budget');
    const timeline = formData.get('timeline');
    const details = formData.get('details');
    
    let whatsappMessage = `Hello! I'd like to request a quote for ${service}.

Name: ${name}
Email: ${email}
Service: ${service}
Budget: ${budget}`;
    
    if (timeline) {
        whatsappMessage += `
Timeline: ${timeline}`;
    }
    
    whatsappMessage += `
Project Details: ${details}`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/233595107319?text=${encodedMessage}`;
    
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
        
        btnLoader.style.display = 'none';
        btnText.textContent = 'Quote Requested!';
        btnText.style.display = 'inline';
        submitBtn.style.background = '#10b981';
        
        setTimeout(() => {
            quoteModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            submitBtn.disabled = false;
            btnText.textContent = 'Request Quote';
            submitBtn.style.background = '';
            e.target.reset();
        }, 2000);
    }, 1500);
});

// Portfolio modal
const portfolioItems2 = document.querySelectorAll('.portfolio-btn');
const portfolioModal = document.getElementById('portfolioModal');
const portfolioModalClose = document.getElementById('portfolioModalClose');

const portfolioData = {
    'TechCorp Website': {
        icon: '🌐',
        description: 'A modern corporate website built with React and Node.js, featuring advanced animations and responsive design.',
        tags: ['Web Design', 'React', 'Node.js']
    },
    'FitTracker App': {
        icon: '📱',
        description: 'Cross-platform fitness tracking application with real-time data sync and social features.',
        tags: ['Mobile App', 'React Native', 'Firebase']
    }
};

portfolioItems2.forEach(btn => {
    btn.addEventListener('click', function() {
        const portfolioItem = this.closest('.portfolio-item');
        const title = portfolioItem.querySelector('h3').textContent;
        const data = portfolioData[title];
        
        if (data) {
            document.getElementById('portfolioModalIcon').textContent = data.icon;
            document.getElementById('portfolioModalTitle').textContent = title;
            document.getElementById('portfolioModalDescription').textContent = data.description;
            
            const tagsContainer = document.getElementById('portfolioModalTags');
            tagsContainer.innerHTML = '';
            data.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'portfolio-tag';
                span.textContent = tag;
                tagsContainer.appendChild(span);
            });
            
            portfolioModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

portfolioModalClose.addEventListener('click', function() {
    portfolioModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

portfolioModal.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-backdrop')) {
        portfolioModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Contact form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const submitBtn = this.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'flex';
    
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const project = formData.get('project');
    const budget = formData.get('budget');
    const message = formData.get('message');
    
    let whatsappMessage = `Hello! I'm interested in your services.

Name: ${name}
Email: ${email}
Project Type: ${project}`;

    if (budget) {
        whatsappMessage += `\nBudget: ${budget}`;
    }
    
    whatsappMessage += `\nDetails: ${message}`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/233595107319?text=${encodedMessage}`;
    
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
        
        btnLoader.style.display = 'none';
        btnText.textContent = 'Message Sent!';
        btnText.style.display = 'inline';
        submitBtn.style.background = '#10b981';
        
        setTimeout(() => {
            submitBtn.disabled = false;
            btnText.textContent = 'Send Message';
            submitBtn.style.background = '';
            event.target.reset();
        }, 3000);
    }, 1500);
});

// Scroll to top
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            if (entry.target.classList.contains('hero')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .portfolio-item, .process-step').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(card);
});

observer.observe(document.querySelector('.hero'));

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (serviceModal.classList.contains('active')) {
            serviceModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        if (portfolioModal.classList.contains('active')) {
            portfolioModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        if (quoteModal.classList.contains('active')) {
            quoteModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

// Initialize other components
document.addEventListener('DOMContentLoaded', function() {
    initTestimonialSlider();
    showSlide(0);
    
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        }, 250);
    });
});