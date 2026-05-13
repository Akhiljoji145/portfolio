// script.js

// Navbar & Scroll Progress
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    
    // Scroll Progress Calculation
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollTop = document.documentElement.scrollTop;
    const progress = (scrollTop / height) * 100;
    if (scrollProgress) scrollProgress.style.width = `${progress}%`;

    // Navbar Background Effect
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg', 'bg-brand-dark/95');
        navbar.classList.remove('bg-brand-dark/80');
    } else {
        navbar.classList.remove('shadow-lg', 'bg-brand-dark/95');
        navbar.classList.add('bg-brand-dark/80');
    }
});

/* --- Premium Interactivity --- */

// 1. Custom Cursor Implementation
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.transform = 'translate(-50%, -50%)';
});

// Cursor Grow Effect on Interactive Elements
const interactiveElements = document.querySelectorAll('a, button, .glass-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
});

// 2. Reveal on Scroll (IntersectionObserver)
const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target); // Reveal only once
        }
    });
}, revealOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 3. 3D Card Tilt Effect
const cards = document.querySelectorAll('.glass-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});

// 4. Optimized 3D Stair/Fold Effect
let ticking = false;
const updateSections = () => {
    const vh = window.innerHeight;
    const scrollSections = document.querySelectorAll('section');
    
    scrollSections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top > 0 && rect.top < vh) {
            const progress = (vh - rect.top) / vh;
            const rotate = (1 - progress) * -12;
            const scale = 0.9 + (progress * 0.1);
            const yOffset = (1 - progress) * 40;
            
            section.style.transform = `perspective(1200px) rotateX(${rotate}deg) translateY(${yOffset}px) scale(${scale})`;
            section.style.opacity = 0.6 + (progress * 0.4);
        } else if (rect.top <= 0) {
            section.style.transform = `rotateX(0deg) translateY(0px) scale(1)`;
            section.style.opacity = 1;
        }
    });
    ticking = false;
};

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateSections);
        ticking = true;
    }
});

// 7. Project Filtering Logic
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// 5. Typing Effect for Hero Subtitle
const typingTarget = document.getElementById('typing-text');
const texts = [
    "MCA Student",
    "Python Full Stack Developer Intern",
    "Web & Mobile App Developer",
    "React Native Specialist"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    if (!typingTarget) return;
    const current = texts[textIndex];
    if (isDeleting) {
        typingTarget.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTarget.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// 6. Hero Mouse Parallax
document.addEventListener('mousemove', (e) => {
    const photo = document.querySelector('.hero-photo-container');
    if (!photo) return;
    
    const x = (window.innerWidth / 2 - e.clientX) / 50;
    const y = (window.innerHeight / 2 - e.clientY) / 50;
    
    photo.style.transform = `translate(${x}px, ${y}px)`;
});

// Initializations
document.addEventListener('DOMContentLoaded', () => {
    type();
    updateSections();
});

console.log("Portfolio perfected with premium effects.");
