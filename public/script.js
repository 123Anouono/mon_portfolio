// 1. Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        
        // Update active class
        navLinksItems.forEach(link => link.classList.remove('active'));
        item.classList.add('active');
    });
});

// 3. Contact form submission
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = btn.innerHTML;
        
        // Show loading state
        btn.innerHTML = '<span>Envoi en cours...</span> <i class="fas fa-spinner fa-spin"></i>';
        btn.disabled = true;
        
        setTimeout(() => {
            formStatus.textContent = 'Message envoyé avec succès ! (Simulation)';
            formStatus.style.color = '#10b981';
            contactForm.reset();
            btn.innerHTML = originalBtnText;
            btn.disabled = false;
            
            setTimeout(() => {
                formStatus.textContent = '';
            }, 5000);
        }, 1500);
    });
}

// ==========================================
// ADVANCED DYNAMIC EFFECTS (META-STYLE)
// ==========================================

// 4. Scroll Reveal Animations
// Automatically add 'reveal' class to important elements
document.querySelectorAll('.bento-item, .timeline-item, .thesis-card, .contact-info-card, .modern-form').forEach((el, index) => {
    el.classList.add('reveal');
    // Stagger effect slightly for adjacent items
    el.style.transitionDelay = `${(index % 3) * 0.1}s`;
});

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

document.querySelectorAll('.reveal').forEach(el => {
    revealOnScroll.observe(el);
});

// 5. Glassmorphism Card Hover Glow Tracking
document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// 6. Magnetic Buttons Effect
const magneticElements = document.querySelectorAll('.btn-primary, .btn-glass, .bento-icon');

magneticElements.forEach(elem => {
    elem.addEventListener('mousemove', function(e) {
        const rect = elem.getBoundingClientRect();
        const h = rect.width / 2;
        const w = rect.height / 2;
        const x = e.clientX - rect.left - h;
        const y = e.clientY - rect.top - w;
        
        // Move element slightly towards the cursor
        elem.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    elem.addEventListener('mouseleave', function() {
        // Reset element position
        elem.style.transform = 'translate(0px, 0px)';
        setTimeout(() => {
            elem.style.transition = 'var(--transition)';
        }, 100);
    });
    
    elem.addEventListener('mouseenter', function() {
        elem.style.transition = 'none'; // Remove transition for smooth tracking
    });
});

// 7. Ambient Background Glow Parallax
document.addEventListener('mousemove', (e) => {
    const glows = document.querySelectorAll('.ambient-glow');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    glows[0].style.transform = `translate(${x * 30}px, ${y * 30}px)`;
    glows[1].style.transform = `translate(${x * -40}px, ${y * -40}px)`;
    glows[2].style.transform = `translate(${x * 20}px, ${y * -20}px)`;
});

// 8. Network Canvas Particle Animation
const canvas = document.getElementById('networkCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    // Mouse interaction for particles
    let mouse = { x: null, y: null, radius: 150 };
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });
    
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    function initCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        particles = [];
        
        // Create particles based on screen size (less on mobile)
        const numParticles = Math.floor((width * height) / 15000);
        
        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 1.5 + 0.5
            });
        }
    }

    function animateCanvas() {
        requestAnimationFrame(animateCanvas);
        ctx.clearRect(0, 0, width, height);
        
        ctx.fillStyle = 'rgba(6, 182, 212, 0.5)'; // Cyan color
        ctx.lineWidth = 0.5;

        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            
            // Move
            p.x += p.vx;
            p.y += p.vy;
            
            // Bounce on edges
            if (p.x < 0 || p.x > width) p.vx = -p.vx;
            if (p.y < 0 || p.y > height) p.vy = -p.vy;
            
            // Draw dot
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Mouse interaction (push away gently)
            if (mouse.x != null) {
                let dx = mouse.x - p.x;
                let dy = mouse.y - p.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    p.x -= dx * 0.01;
                    p.y -= dy * 0.01;
                }
            }

            // Draw lines between close particles
            for (let j = i + 1; j < particles.length; j++) {
                let p2 = particles[j];
                let dist = Math.sqrt(Math.pow(p.x - p2.x, 2) + Math.pow(p.y - p2.y, 2));
                
                if (dist < 100) {
                    ctx.strokeStyle = `rgba(6, 182, 212, ${0.2 - (dist/100) * 0.2})`;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }
        }
    }

    window.addEventListener('resize', () => {
        initCanvas();
    });

    initCanvas();
    animateCanvas();
}
