// Animated Counter
function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        obj.innerHTML = '$' + value.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animate value counter when page loads
window.addEventListener('load', () => {
    animateValue("valueCounter", 0, 48200, 2000);
});

// Value Calculator
const deviceValues = {
    laptop: { profit: 32, tax: 41, co2: 0.12 },
    desktop: { profit: 25, tax: 35, co2: 0.15 },
    server: { profit: 150, tax: 180, co2: 0.8 },
    mobile: { profit: 8, tax: 12, co2: 0.05 }
};

const quantitySlider = document.getElementById('quantity');
const quantityDisplay = document.getElementById('quantityDisplay');
const deviceType = document.getElementById('deviceType');

function updateCalculator() {
    const quantity = parseInt(quantitySlider.value);
    const device = deviceType.value;
    const values = deviceValues[device];
    
    const profitTotal = quantity * values.profit;
    const taxTotal = quantity * values.tax;
    const co2Total = (quantity * values.co2).toFixed(1);
    const total = profitTotal + taxTotal;
    
    quantityDisplay.textContent = quantity;
    document.getElementById('profitValue').textContent = '$' + profitTotal.toLocaleString();
    document.getElementById('taxValue').textContent = '$' + taxTotal.toLocaleString();
    document.getElementById('co2Value').textContent = co2Total + 't';
    document.getElementById('totalValue').textContent = '$' + total.toLocaleString();
}

quantitySlider.addEventListener('input', updateCalculator);
deviceType.addEventListener('change', updateCalculator);

// Initialize calculator
updateCalculator();

// Smooth scrolling for navigation links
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

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Add mobile menu styles dynamically
const style = document.createElement('style');
style.textContent = `
    .nav-menu.active {
        display: flex;
        position: fixed;
        top: 70px;
        right: 0;
        background: white;
        width: 100%;
        max-width: 300px;
        height: 100vh;
        flex-direction: column;
        padding: 2rem;
        box-shadow: -2px 0 5px rgba(0,0,0,0.1);
        animation: slideIn 0.3s ease;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(0);
        }
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
`;
document.head.appendChild(style);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add fade-in animation to sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Open calculator function (for CTA button)
function openCalculator() {
    document.getElementById('value').scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
    
    // Add a pulse effect to the calculator
    const calculator = document.querySelector('.value-calculator');
    calculator.style.animation = 'pulse 1s ease';
    setTimeout(() => {
        calculator.style.animation = '';
    }, 1000);
}

// Add pulse animation
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0% {
            box-shadow: 0 0 0 0 rgba(13, 148, 136, 0.4);
        }
        70% {
            box-shadow: 0 0 0 20px rgba(13, 148, 136, 0);
        }
        100% {
            box-shadow: 0 0 0 0 rgba(13, 148, 136, 0);
        }
    }
`;
document.head.appendChild(pulseStyle);

// Add hover effect to metric cards
document.querySelectorAll('.metric-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Dynamic year for footer
const currentYear = new Date().getFullYear();
document.querySelector('.footer-bottom p').innerHTML = `&copy; ${currentYear} RYGNeco. All rights reserved.`;

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Initialize body opacity
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// Navbar scroll effect
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
});

navbar.style.transition = 'transform 0.3s ease';

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
}); 