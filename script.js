// ============================================
// Navigation & Mobile Menu
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
    });
});

// ============================================
// Smooth Scroll for Navigation Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// Search Functionality
// ============================================
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.search-btn');

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        console.log('البحث عن:', query);
        // هنا يمكن إضافة منطق البحث الفعلي
        alert(`جاري البحث عن: ${query}`);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// ============================================
// CTA Button Functionality
// ============================================
const ctaBtn = document.querySelector('.cta-btn');
ctaBtn.addEventListener('click', () => {
    const mangaSection = document.getElementById('manga');
    mangaSection.scrollIntoView({ behavior: 'smooth' });
});

// ============================================
// Read Button Functionality
// ============================================
const readBtns = document.querySelectorAll('.read-btn');
readBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const mangaTitle = btn.closest('.manga-card').querySelector('h3').textContent;
        console.log('فتح المانغا:', mangaTitle);
        alert(`جاري فتح: ${mangaTitle}`);
    });
});

// ============================================
// Category Card Interaction
// ============================================
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const categoryName = card.querySelector('h3').textContent;
        console.log('اختيار التصنيف:', categoryName);
        alert(`تم اختيار تصنيف: ${categoryName}`);
    });
});

// ============================================
// Scroll Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe manga cards
document.querySelectorAll('.manga-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// ============================================
// Active Navigation Link
// ============================================
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--accent-pink)';
        } else {
            link.style.color = 'var(--text-light)';
        }
    });
});

// ============================================
// Navbar Background on Scroll
// ============================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 30px rgba(217, 70, 239, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 20px rgba(217, 70, 239, 0.1)';
    }
});

// ============================================
// Page Load Animation
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// Responsive Mobile Menu
// ============================================
function handleMobileMenu() {
    if (window.innerWidth <= 768) {
        navMenu.style.display = 'none';
    } else {
        navMenu.style.display = 'flex';
    }
}

window.addEventListener('resize', handleMobileMenu);
handleMobileMenu();

// ============================================
// Add Ripple Effect to Buttons
// ============================================
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

document.querySelectorAll('.cta-btn, .read-btn').forEach(button => {
    button.addEventListener('click', createRipple);
});

// ============================================
// Console Welcome Message
// ============================================
console.log('%c🎨 مرحباً بك في منصة OSM للمانغا!', 'color: #d946ef; font-size: 20px; font-weight: bold;');
console.log('%cتم تطوير هذا الموقع بحب وعناية 💜', 'color: #a855f7; font-size: 14px;');
