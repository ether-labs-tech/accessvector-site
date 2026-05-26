// Initialize everything on DOM load
document.addEventListener('DOMContentLoaded', () => {
    feather.replace();
    initParticles();
    initSmoothScroll();
    initIntersectionObservers();
    initHoverEffects();
    initMobileMenu();
});

// Smooth scroll functionality
function initSmoothScroll() {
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
}

// Mobile Menu Functionality
function initMobileMenu() {
    const menuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent document click from immediately closing menu
            mobileMenu.classList.toggle('hidden');
            menuButton.classList.toggle('active');
            
            // Update icon to X when menu is open
            const icon = menuButton.querySelector('i');
            if (!mobileMenu.classList.contains('hidden')) {
                icon.setAttribute('data-feather', 'x');
            } else {
                icon.setAttribute('data-feather', 'menu');
            }
            feather.replace();
        });

        // Close menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuButton.classList.remove('active');
                const icon = menuButton.querySelector('i');
                icon.setAttribute('data-feather', 'menu');
                feather.replace();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
                menuButton.classList.remove('active');
                const icon = menuButton.querySelector('i');
                icon.setAttribute('data-feather', 'menu');
                feather.replace();
            }
        });
    }
}

// Intersection Observer for fade-in animations
function initIntersectionObservers() {
    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                if (entry.target.classList.contains('animate-on-scroll')) {
                    entry.target.classList.add('animate-float');
                }
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Observe elements
    document.querySelectorAll('.feature-card, .tech-card, .investment-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize hover effects
function initHoverEffects() {
    // Feature cards hover effect
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Parallax effect for background
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX * -0.01);
        const moveY = (e.clientY * -0.01);
        document.querySelector('.bg-gradient').style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
}

// Dynamic typing effect for headings
function initTypingEffect() {
    const titles = document.querySelectorAll('.typing-effect');
    titles.forEach(title => {
        const text = title.textContent;
        title.textContent = '';
        let i = 0;
        const typing = setInterval(() => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typing);
            }
        }, 100);
    });
}

// Particle animation
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');

    // Set canvas size
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Particle settings
    const particles = [];
    const particleCount = 100;
    const particleColor = 'rgba(239, 68, 68, 0.5)'; // Red glow
    const alternateColor = 'rgba(6, 182, 212, 0.5)'; // Cyan glow

    // Create particles
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.velocityX = (Math.random() - 0.5) * 0.5;
            this.velocityY = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2;
            this.color = Math.random() > 0.5 ? particleColor : alternateColor;
            this.alpha = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.velocityX;
            this.y += this.velocityY;

            // Wrap around screen
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;

            // Create connections
            particles.forEach(particle => {
                const distance = Math.hypot(this.x - particle.x, this.y - particle.y);
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = this.color;
                    ctx.globalAlpha = (100 - distance) / 1000;
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(particle.x, particle.y);
                    ctx.stroke();
                }
            });
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.alpha;
            ctx.fill();
        }
    }

    // Create initial particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Mouse interaction
    let mouse = { x: null, y: null, radius: 150 };

    canvas.addEventListener('mousemove', (event) => {
        mouse.x = event.x;
        mouse.y = event.y;
        
        // Create ripple effect
        particles.forEach(particle => {
            const dx = mouse.x - particle.x;
            const dy = mouse.y - particle.y;
            const distance = Math.hypot(dx, dy);
            
            if (distance < mouse.radius) {
                const angle = Math.atan2(dy, dx);
                const force = (mouse.radius - distance) / mouse.radius;
                particle.velocityX -= Math.cos(angle) * force * 0.02;
                particle.velocityY -= Math.sin(angle) * force * 0.02;
            }
        });
    });
}
