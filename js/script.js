document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       1. ANIMATION HEADER (HERO SECTION)
       ========================================= */
    const parallaxBg = document.getElementById('parallax-bg');
    const headerSection = document.querySelector('header');
    const titleWrapper = document.getElementById('tilt-title');
    const highlightSpan = document.querySelector('.highlight-text');

    // A. Parallax Effect (Image de fond)
    if (parallaxBg) {
        window.addEventListener('scroll', () => {
            let offset = window.scrollY;
            parallaxBg.style.transform = `translateY(${offset * 0.5}px)`;
        });
    }

    // B. Tilt 3D Effect (Titre qui suit la souris)
    if (headerSection && titleWrapper) {
        headerSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            titleWrapper.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        headerSection.addEventListener('mouseleave', () => {
            titleWrapper.style.transition = 'all 0.5s ease';
            titleWrapper.style.transform = `rotateY(0deg) rotateX(0deg)`;
            setTimeout(() => {
                titleWrapper.style.transition = 'none';
            }, 500);
        });
    }

    // C. Typewriter Effect (Machine à écrire)
    if (highlightSpan) {
        const words = ["Web & Logiciel", "Front-end & UI", "Back-end & API", "Mobile & App"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                highlightSpan.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                highlightSpan.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000; // Pause à la fin du mot
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500; // Pause avant le nouveau mot
            }

            setTimeout(typeEffect, typeSpeed);
        }
        typeEffect();
    }

    /* =========================================
       2. NAVIGATION & SMOOTH SCROLL
       ========================================= */
    // Menu Burger (Si tu l'utilises)
    const burger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav-links');
    
    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
        });
    }

    // Smooth Scroll pour les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Fermer le menu mobile si ouvert
                if (nav && nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    if(burger) burger.classList.remove('toggle');
                }

                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* =========================================
       3. ANIMATION AU SCROLL (REVEAL)
       ========================================= */
    // Utilisation d'IntersectionObserver (Plus performant que window.onscroll)
    const revealElements = document.querySelectorAll('.reveal, .reveal-text');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // On arrête d'observer une fois animé
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* =========================================
       4. ANIMATION DES COMPTEURS (STATS)
       ========================================= */
    const counters = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-count');
                const speed = 200; // Vitesse d'animation
                const increment = Math.ceil(target / speed) || 1; // Sécurité division par 0
                
                let count = 0;
                
                const updateCounter = () => {
                    count += increment;
                    if (count < target) {
                        counter.innerText = Math.ceil(count);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => statsObserver.observe(counter));

    /* =========================================
       5. EFFET CARTES CYBER
       ========================================= */
    const cyberCards = document.querySelectorAll('.cyber-card-container');
    
    cyberCards.forEach(card => {
        const canvas = card.querySelector('.cyber-canvas');
        const cyberCard = card.querySelector('.cyber-card');
        
        // Optimisation Mobile: réduire les éléments décoratifs
        if (window.innerWidth < 768 && canvas) {
            const trackers = canvas.querySelectorAll('.cyber-tracker');
            for (let i = 3; i < trackers.length; i++) {
                trackers[i].remove();
            }
        }
        
        if (cyberCard) {
            card.addEventListener('mouseenter', () => {
                cyberCard.style.filter = 'brightness(1.2)';
            });
            
            card.addEventListener('mouseleave', () => {
                cyberCard.style.filter = 'brightness(1)';
                cyberCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
            });
        }
    });

    /* =========================================
       6. FORMULAIRE DE CONTACT (Simulation Mailto)
       ========================================= */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.innerHTML : 'Envoyer';
            const formStatus = document.getElementById('formStatus');
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Feedback visuel
            if(submitBtn) {
                submitBtn.innerHTML = '<span>📤 Envoi en cours...</span>';
                submitBtn.disabled = true;
            }
            
            setTimeout(() => {
                // Création lien Mailto
                const subject = `Portfolio Contact: ${name}`;
                const body = `Nom: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
                const mailtoLink = `mailto:louismicheldjato9@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
                
                window.location.href = mailtoLink;
                
                // Message succès
                if(formStatus) {
                    formStatus.innerHTML = '✅ Client email ouvert ! Complétez et envoyez.';
                    formStatus.style.backgroundColor = '#d4edda';
                    formStatus.style.color = '#155724';
                    formStatus.style.display = 'block';
                    
                    // Cacher après 5s
                    setTimeout(() => { formStatus.style.display = 'none'; }, 5000);
                }
                
                this.reset();
                if(submitBtn) {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
            }, 1000);
        });
    }

    /* =========================================
       7. ÉTINCELLES (SPARKLES)
       ========================================= */
    function createSparkles() {
        const sparkleContainer = document.querySelector('.glow-h1 .sparkle');
        if (!sparkleContainer) return;
        
        // Nettoyage ancien
        const existingSparkles = sparkleContainer.querySelectorAll('span');
        if (existingSparkles.length > 5) {
             existingSparkles[0].remove();
        }
        
        // Création
        const sparkle = document.createElement('span');
        const x = Math.random();
        const y = Math.random();
        sparkle.style.setProperty('--x', x);
        sparkle.style.setProperty('--y', y);
        sparkle.style.animationDelay = `${Math.random() * 3}s`;
        
        sparkleContainer.appendChild(sparkle);
    }

    // Lancer les étincelles
    const sparkleContainer = document.querySelector('.glow-h1 .sparkle');
    if (sparkleContainer) {
        // Initial set
        for(let i=0; i<5; i++) createSparkles();
        // Loop
        setInterval(createSparkles, 800);
    }
});


// Animation au scroll pour la section contact
function animateOnScroll() {
    const contactSection = document.querySelector('#contact .contact-container');
    const sectionPosition = contactSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;

    if (sectionPosition < screenPosition) {
        contactSection.classList.add('visible');
    }
}

// Initialisation
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);



