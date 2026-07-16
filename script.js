// All displayed quantities are fictional, illustrative workflow data.
function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
        if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
}

window.addEventListener('load', () => {
    animateValue('valueCounter', 0, 120, 1200);
});

const workflowRatios = {
    laptop: { testing: 0.35 },
    desktop: { testing: 0.4 },
    server: { testing: 0.5 },
    mobile: { testing: 0.3 }
};

const quantitySlider = document.getElementById('quantity');
const quantityDisplay = document.getElementById('quantityDisplay');
const deviceType = document.getElementById('deviceType');

function updateScenario() {
    const quantity = Number.parseInt(quantitySlider.value, 10);
    const testing = Math.round(quantity * workflowRatios[deviceType.value].testing);
    const disposition = quantity - testing;

    quantityDisplay.textContent = quantity.toLocaleString();
    document.getElementById('intakeValue').textContent = quantity.toLocaleString();
    document.getElementById('testingValue').textContent = testing.toLocaleString();
    document.getElementById('dispositionValue').textContent = disposition.toLocaleString();
    document.getElementById('totalValue').textContent = quantity.toLocaleString();
}

quantitySlider.addEventListener('input', updateScenario);
deviceType.addEventListener('change', updateScenario);
updateScenario();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (event) {
        event.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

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
    @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
    .hamburger.active span:nth-child(1) { transform: rotate(-45deg) translate(-5px, 6px); }
    .hamburger.active span:nth-child(2) { opacity: 0; }
    .hamburger.active span:nth-child(3) { transform: rotate(45deg) translate(-5px, -6px); }
`;
document.head.appendChild(style);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

function openScenario() {
    document.getElementById('value').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

document.querySelector('.footer-bottom p').innerHTML = `&copy; ${new Date().getFullYear()} RYGNeco. Prototype archive.`;

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    navbar.style.transform = scrollTop > lastScrollTop && scrollTop > 100 ? 'translateY(-100%)' : 'translateY(0)';
    lastScrollTop = scrollTop;
});
navbar.style.transition = 'transform 0.3s ease';
