// HireSense Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializeChatbot();
    initializeAnimations();
    initializeParallax();
    initializeTypingAnimation();
    initializeStats();
    initializeScrollEffects();
    
    // Smooth scroll for navigation links
    function initializeNavigation() {
        const navLinkElements = document.querySelectorAll('a[href^="#"]');
        
        navLinkElements.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerOffset = 70;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Mobile menu toggle
        const hamburger = document.querySelector('.hamburger');
        const navLinksContainer = document.querySelector('.nav-links');
        
        if (hamburger) {
            hamburger.addEventListener('click', function() {
                navLinksContainer.classList.toggle('active');
                hamburger.classList.toggle('active');
            });
        }
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (navLinksContainer && navLinksContainer.classList.contains('active') && 
                !navLinksContainer.contains(e.target) && !hamburger.contains(e.target)) {
                navLinksContainer.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
        
        // Navbar background on scroll
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(10, 14, 39, 0.95)';
            } else {
                navbar.style.background = 'rgba(10, 14, 39, 0.8)';
            }
        });
    }
    
    // Chatbot functionality
    function initializeChatbot() {
        const chatbotTrigger = document.getElementById('chatbot-trigger');
        const chatbotPopup = document.getElementById('chatbot-popup');
        const chatbotClose = document.getElementById('chatbot-close');
        const chatbotInput = document.querySelector('.chatbot-input input');
        const chatbotSend = document.querySelector('.chatbot-input button');
        const chatbotMessages = document.querySelector('.chatbot-messages');
        
        // Toggle chatbot
        chatbotTrigger.addEventListener('click', function() {
            chatbotPopup.classList.toggle('active');
        });
        
        chatbotClose.addEventListener('click', function() {
            chatbotPopup.classList.remove('active');
        });
        
        // Close chatbot when clicking outside
        document.addEventListener('click', function(e) {
            if (chatbotPopup.classList.contains('active') && 
                !chatbotPopup.contains(e.target) && 
                !chatbotTrigger.contains(e.target)) {
                chatbotPopup.classList.remove('active');
            }
        });
        
        // Send message
        function sendMessage() {
            const message = chatbotInput.value.trim();
            if (message) {
                addMessage(message, 'user');
                chatbotInput.value = '';
                
                // Simulate AI response
                setTimeout(() => {
                    addTypingIndicator();
                    setTimeout(() => {
                        removeTypingIndicator();
                        addMessage(getAIResponse(message), 'ai');
                    }, 1500);
                }, 500);
            }
        }
        
        chatbotSend.addEventListener('click', sendMessage);
        
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `chatbot-message ${sender}-message`;
            messageDiv.innerHTML = `<p>${text}</p>`;
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }
        
        function addTypingIndicator() {
            const typingDiv = document.createElement('div');
            typingDiv.className = 'chatbot-message ai-message typing';
            typingDiv.innerHTML = `
                <p>
                    <span class="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </p>
            `;
            chatbotMessages.appendChild(typingDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }
        
        function removeTypingIndicator() {
            const typing = chatbotMessages.querySelector('.typing');
            if (typing) {
                typing.remove();
            }
        }
        
        function getAIResponse(message) {
            const responses = [
                "I'd be happy to help you with your career goals! Could you tell me more about your background?",
                "Based on your interests, I can suggest some great career paths. What industry excites you most?",
                "Let's work on optimizing your resume. What position are you targeting?",
                "Great question! Our AI can help you prepare for interviews in any field. What role are you applying for?",
                "I can analyze your skills and suggest personalized learning paths. What are your current strengths?",
                "That's an excellent career move! Let me help you prepare for that transition.",
                "Our mock interview feature can help you practice for that specific role. Would you like to start?",
                "I can provide insights on market trends for that field. Let's discuss your career strategy!"
            ];
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }
    
    // Intersection Observer for animations
    function initializeAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = entry.target.dataset.animation || 'fadeInUp 0.8s ease-out forwards';
                    entry.target.style.opacity = '1';
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.feature-card, .testimonial-card, .step');
        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.animationDelay = `${index * 0.1}s`;
            observer.observe(el);
        });
    }
    
    // Parallax scrolling effects
    function initializeParallax() {
        const particles = document.querySelector('.hero-particles');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (particles) {
                particles.style.transform = `translateY(${rate}px)`;
            }
        });
    }
    
    // Enhanced typing animation for hero
    function initializeTypingAnimation() {
        const typingElements = document.querySelectorAll('.typing-indicator span');
        
        typingElements.forEach((span, index) => {
            span.style.animationDelay = `${index * 0.2}s`;
        });
        
        // Simulate new messages appearing
        setInterval(() => {
            const aiInterface = document.querySelector('.ai-interface');
            if (aiInterface && Math.random() > 0.7) {
                const shimmer = aiInterface.querySelector('::before');
                aiInterface.style.animation = 'shimmer 2s ease-in-out';
                setTimeout(() => {
                    aiInterface.style.animation = '';
                }, 2000);
            }
        }, 5000);
    }
    
    // Animated counters for stats
    function initializeStats() {
        const stats = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(stat => observer.observe(stat));
        
        function animateCounter(element) {
            const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    element.textContent = element.textContent.replace(/\d+/, target);
                    clearInterval(timer);
                } else {
                    element.textContent = element.textContent.replace(/\d+/, Math.floor(current));
                }
            }, 16);
        }
    }
    
    // Advanced scroll effects
    function initializeScrollEffects() {
        let ticking = false;
        
        function updateScrollEffects() {
            const scrollY = window.pageYOffset;
            const windowHeight = window.innerHeight;
            
            // Feature cards glow effect on scroll
            const featureCards = document.querySelectorAll('.feature-card');
            featureCards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const centerY = rect.top + rect.height / 2;
                const distanceFromCenter = Math.abs(centerY - windowHeight / 2);
                const maxDistance = windowHeight / 2;
                const intensity = Math.max(0, 1 - distanceFromCenter / maxDistance);
                
                if (intensity > 0.3) {
                    card.style.boxShadow = `0 0 ${50 * intensity}px rgba(0, 102, 255, ${0.3 * intensity})`;
                } else {
                    card.style.boxShadow = '';
                }
            });
            
            ticking = false;
        }
        
        function requestScrollUpdate() {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestScrollUpdate);
    }
    
    // Button hover effects
    const buttons = document.querySelectorAll('button[class*="btn"]');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
        
        // Click ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            from {
                transform: scale(0);
                opacity: 1;
            }
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        .nav-links.active {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            flex-direction: column;
            background: rgba(10, 14, 39, 0.95);
            backdrop-filter: blur(20px);
            padding: 1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        
        @media (max-width: 768px) {
            .nav-links {
                display: none;
            }
        }
        
        /* Enhanced animations */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Gradient text animation */
        .gradient-text {
            animation: gradientShift 3s ease-in-out infinite;
        }
        
        @keyframes gradientShift {
            0%, 100% {
                background: linear-gradient(135deg, #0066ff 0%, #00d4ff 100%);
                -webkit-background-clip: text;
                background-clip: text;
            }
            50% {
                background: linear-gradient(135deg, #7c3aed 0%, #0066ff 100%);
                -webkit-background-clip: text;
                background-clip: text;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Performance optimization
    const throttle = (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };
    
    // Optimized scroll events
    window.addEventListener('scroll', throttle(() => {
        // Additional scroll optimizations can be added here
    }, 16));
    
    // Preload critical images
    const criticalImages = [
        'https://images.unsplash.com/photo-1494790108755-2616b612b17c?w=60&h=60&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
    
    // Add loading state management
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Trigger initial animations
        const heroContent = document.querySelector('.hero-content');
        const heroVisual = document.querySelector('.hero-visual');
        
        if (heroContent) heroContent.style.animation = 'slideInLeft 1s ease-out';
        if (heroVisual) heroVisual.style.animation = 'slideInRight 1s ease-out';
    });
    
    // Error handling for missing elements
    const requiredElements = [
        '#chatbot-trigger',
        '#chatbot-popup',
        '.hero-particles',
        '.navbar'
    ];
    
    requiredElements.forEach(selector => {
        if (!document.querySelector(selector)) {
            console.warn(`Element ${selector} not found. Some features may not work correctly.`);
        }
    });
    
    // Accessibility enhancements
    document.addEventListener('keydown', function(e) {
        // ESC key closes chatbot
        if (e.key === 'Escape') {
            const chatbotPopup = document.getElementById('chatbot-popup');
            if (chatbotPopup && chatbotPopup.classList.contains('active')) {
                chatbotPopup.classList.remove('active');
            }
        }
        
        // Enter key activates focused buttons
        if (e.key === 'Enter' && document.activeElement.tagName === 'BUTTON') {
            document.activeElement.click();
        }
    });
    
    // Add focus management for better accessibility
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            const modal = document.querySelector('.chatbot-popup.active');
            if (modal) {
                const focusable = modal.querySelectorAll(focusableElements);
                const firstFocusable = focusable[0];
                const lastFocusable = focusable[focusable.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        lastFocusable.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        firstFocusable.focus();
                        e.preventDefault();
                    }
                }
            }
        }
    });
    
    console.log('HireSense landing page initialized successfully! 🚀');
});