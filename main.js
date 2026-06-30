// EmailJS configuration
const EMAILJS_CONFIG = {
    publicKey: '5gC6giMbOAJC8MVYg',
    serviceId: 'service_1dk6ofn',
    templateId: 'template_3w2q20v'
};

function getEmailJS() {
    if (!window.emailjs) {
        throw new Error('EmailJS SDK not loaded. Check your internet connection.');
    }
    return window.emailjs;
}

// Particle Network Animation
class ParticleNetwork {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        this.maxDistance = 150;
        this.particleCount = 80;
        
        this.init();
        this.bindEvents();
        this.animate();
    }
    
    init() {
        this.resize();
        this.createParticles();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }
    
    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
        
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        window.addEventListener('mouseout', () => {
            this.mouse.x = -1000;
            this.mouse.y = -1000;
        });
    }
    
    drawParticle(particle) {
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.fill();
    }
    
    drawLine(p1, p2, distance) {
        const opacity = 1 - (distance / this.maxDistance);
        this.ctx.beginPath();
        this.ctx.moveTo(p1.x, p1.y);
        this.ctx.lineTo(p2.x, p2.y);
        this.ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.3})`;
        this.ctx.lineWidth = 0.5;
        this.ctx.stroke();
    }
    
    updateParticle(particle) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off edges
        if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
        
        // Keep particles in bounds
        particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
        
        // Mouse interaction
        const dx = this.mouse.x - particle.x;
        const dy = this.mouse.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
            const force = (100 - distance) / 100;
            particle.x -= (dx / distance) * force * 2;
            particle.y -= (dy / distance) * force * 2;
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            this.updateParticle(particle);
            this.drawParticle(particle);
        });
        
        // Draw connections
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.maxDistance) {
                    this.drawLine(this.particles[i], this.particles[j], distance);
                }
            }
        }
        
        // Connect mouse to nearby particles
        this.particles.forEach(particle => {
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < this.maxDistance) {
                this.drawLine(
                    { x: this.mouse.x, y: this.mouse.y },
                    particle,
                    distance
                );
            }
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particle network
    const canvas = document.getElementById('particlesCanvas');
    if (canvas) {
        new ParticleNetwork(canvas);
    }
    
    // Initialize i18n system
    if (typeof i18n !== 'undefined') {
        i18n.init();
        
        // Language switcher
        const langSwitcher = document.getElementById('langSwitcher');
        if (langSwitcher) {
            const langButtons = langSwitcher.querySelectorAll('.lang-btn');
            langButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const lang = this.getAttribute('data-lang');
                    i18n.setLanguage(lang);
                });
            });
        }
        
        // Update placeholders for inputs
        function updatePlaceholders() {
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                el.placeholder = i18n.t(key);
            });
        }
        
        // Override i18n.updatePage to also update placeholders
        const originalUpdatePage = i18n.updatePage;
        i18n.updatePage = function() {
            originalUpdatePage.call(this);
            updatePlaceholders();
        };
        
        updatePlaceholders();
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active nav item on scroll
    function updateActiveNav() {
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const scrollPosition = window.scrollY + navHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
        
        // Handle hero section (when at top of page)
        if (window.scrollY < 100) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            const homeLink = document.querySelector('.nav-link[href="#hero"]');
            if (homeLink) {
                homeLink.classList.add('active');
            }
        }
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
    
    // Form validation and submission
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        // Real-time validation
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const projectTypeInput = document.getElementById('projectType');
        const messageInput = document.getElementById('message');
        const submitButton = contactForm.querySelector('.submit-button');
        
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        function showMessage(text, isError = false) {
            if (formMessage) {
                formMessage.textContent = text;
                formMessage.className = 'form-message ' + (isError ? 'error' : 'success');
                formMessage.style.display = 'block';
                
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        }
        
        emailInput.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.setCustomValidity(typeof i18n !== 'undefined' ? i18n.t('contact.form.error') : 'Please enter a valid email address');
            } else {
                this.setCustomValidity('');
            }
        });
        
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const title = projectTypeInput && projectTypeInput.value.trim()
                ? projectTypeInput.value.trim()
                : 'General Inquiry';
            const message = messageInput.value.trim();
            
            if (!name || !email || !message) {
                const errorMsg = typeof i18n !== 'undefined' ? i18n.t('contact.form.error') : 'Please fill in all required fields.';
                showMessage(errorMsg, true);
                return;
            }
            
            if (!validateEmail(email)) {
                const errorMsg = typeof i18n !== 'undefined' ? i18n.t('contact.form.error') : 'Please enter a valid email address.';
                showMessage(errorMsg, true);
                return;
            }
            
            const successMsg = typeof i18n !== 'undefined' ? i18n.t('contact.form.success') : 'Thank you! Your message has been sent. I\'ll get back to you soon.';
            const sendErrorMsg = 'Something went wrong while sending your message. Please try again later.';
            
            if (submitButton) {
                submitButton.disabled = true;
            }
            
            try {
                const emailjs = getEmailJS();
                const formTime = document.getElementById('formTime');

                if (projectTypeInput && !projectTypeInput.value.trim()) {
                    projectTypeInput.value = 'General Inquiry';
                }

                if (formTime) {
                    formTime.value = new Date().toLocaleString();
                }

                await emailjs.sendForm(
                    EMAILJS_CONFIG.serviceId,
                    EMAILJS_CONFIG.templateId,
                    contactForm,
                    EMAILJS_CONFIG.publicKey
                );
                
                showMessage(successMsg, false);
                contactForm.reset();
            } catch (error) {
                console.error('EmailJS error:', error);
                const apiMessage = error && (error.text || error.message) ? (error.text || error.message) : '';
                const details = apiMessage ? ` (${apiMessage})` : '';
                showMessage(
                    sendErrorMsg + details + ` [service: ${EMAILJS_CONFIG.serviceId}, template: ${EMAILJS_CONFIG.templateId}]`,
                    true
                );
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                }
            }
        });
    }
});
