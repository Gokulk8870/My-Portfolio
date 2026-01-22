// Portfolio Website JavaScript with EmailJS Integration

// EmailJS Configuration - REPLACE WITH YOUR ACTUAL KEYS
const EMAILJS_PUBLIC_KEY = 'VQxrnhua0h3_NHWDX';  // Your EmailJS public key
const EMAILJS_SERVICE_ID = 'service_00jntlg';  // Your Gmail service ID
const EMAILJS_TEMPLATE_ID = 'template_piths0s'; // Your template ID

// Initialize EmailJS
(function() {
    emailjs.init(EMAILJS_PUBLIC_KEY);
})();

// Spam protection
let lastSubmitTime = 0;
const COOLDOWN_TIME = 5000; // 5 seconds

// Project data
const projects = [
    {
        id: 1,
        title: "E-Commerce Web Application",
        category: "Academic Project",
        description: "Complete online shopping platform with user authentication and payment integration. Features user registration, login, and profile management system. Product catalog with search, filter, and shopping cart functionality. Admin dashboard for inventory and order management.",
        image: "assets/images/project1.jpg",
        tags: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript"],
        github: "https://github.com/Gokulk8870",
        demo: null
    },
    {
        id: 2,
        title: "Task Management System",
        category: "Academic Project", 
        description: "Web-based application for organizing and tracking daily tasks and projects. Create, edit, delete, and categorize tasks with priority levels. Progress tracking with visual charts and completion statistics. Responsive design for desktop and mobile devices.",
        image: "assets/images/project2.jpg",
        tags: ["React.js", "Node.js", "MongoDB", "CSS3"],
        github: "https://github.com/Gokulk8870",
        demo: null
    },
    {
        id: 3,
        title: "Student Information Management",
        category: "Academic Project",
        description: "Database-driven system for managing student records and academic data. Student enrollment, course registration, and grade management. Generate reports and analytics for academic performance. Role-based access control for students, faculty, and administrators.",
        image: "assets/images/project3.jpg", 
        tags: ["Java", "MySQL", "Swing", "JDBC"],
        github: "https://github.com/Gokulk8870",
        demo: null
    }
];

// Tech stack for skills section with icons
const techStack = [
    { name: "Java", icon: "☕" },
    { name: "Python", icon: "🐍" },
    { name: "JavaScript", icon: "⚡" },
    { name: "PHP", icon: "🐘" },
    { name: "C++", icon: "⚙️" },
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "React.js", icon: "⚛️" },
    { name: "Laravel", icon: "🔥" },
    { name: "Bootstrap", icon: "📱" },
    { name: "MySQL", icon: "🗄️" },
    { name: "Git", icon: "📝" },
    { name: "GitHub", icon: "🐙" },
    { name: "VS Code", icon: "💻" },
    { name: "Postman", icon: "📮" },
    { name: "XAMPP", icon: "🚀" },
    { name: "Linux", icon: "🐧" }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Trigger page load animation after a brief delay
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    initializeWebsite();
});

// Initialize website functionality
function initializeWebsite() {
    setupNavigation();
    setupAnimations();
    setupTechStack();
    setupProjectCards();
    setupContactForm();
    setupScrollEffects();
    setupDownloadButton();
}

// Navigation functionality
function setupNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
    
    // Active navigation highlighting
    window.addEventListener('scroll', updateActiveNavigation);
}

// Update active navigation based on scroll position
function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Setup scroll animations
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.animate-fade-up, .animate-scale-in');
    animatedElements.forEach(el => {
        el.classList.add('loading');
        observer.observe(el);
    });
}

// Setup tech stack badges with icons
function setupTechStack() {
    const techStackContainer = document.getElementById('techStack');
    
    if (techStackContainer) {
        techStack.forEach((tech, index) => {
            const badge = document.createElement('span');
            badge.className = 'tech-badge';
            badge.innerHTML = `<span class="tech-icon">${tech.icon}</span> ${tech.name}`;
            badge.style.animationDelay = `${index * 0.05}s`;
            techStackContainer.appendChild(badge);
        });
    }
}

// Setup project cards and modal
function setupProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            if (projects[index]) {
                showProjectModal(projects[index]);
            }
        });
    });
}

// Show project modal with details
function showProjectModal(project) {
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalCategory = document.getElementById('modalCategory');
    const modalDescription = document.getElementById('modalDescription');
    const modalTags = document.getElementById('modalTags');
    
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalImage) {
        modalImage.src = project.image;
        modalImage.alt = project.title;
    }
    if (modalCategory) modalCategory.textContent = project.category;
    if (modalDescription) modalDescription.textContent = project.description;
    
    // Clear and populate tags
    if (modalTags) {
        modalTags.innerHTML = '';
        project.tags.forEach(tag => {
            const tagSpan = document.createElement('span');
            tagSpan.className = 'badge bg-primary me-2 mb-2';
            tagSpan.textContent = tag;
            modalTags.appendChild(tagSpan);
        });
    }
    
    if (modal) {
        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();
    }
}

// Contact form functionality with EmailJS
function setupContactForm() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitFormWithEmailJS();
        }
    });
    
    // Real-time validation
    if (nameInput) nameInput.addEventListener('blur', () => validateField(nameInput, 'Name is required'));
    if (emailInput) emailInput.addEventListener('blur', () => validateEmail(emailInput));
    if (messageInput) messageInput.addEventListener('blur', () => validateField(messageInput, 'Message is required'));
}

// Form validation
function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    let isValid = true;
    
    if (name && !validateField(name, 'Name is required')) isValid = false;
    if (email && !validateEmail(email)) isValid = false;
    if (message && !validateField(message, 'Message is required')) isValid = false;
    
    return isValid;
}

// Validate individual field
function validateField(field, errorMessage) {
    const value = field.value.trim();
    const feedback = field.nextElementSibling;
    
    if (!value) {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        if (feedback) feedback.textContent = errorMessage;
        return false;
    } else {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        if (feedback) feedback.textContent = '';
        return true;
    }
}

// Validate email field
function validateEmail(emailField) {
    const email = emailField.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const feedback = emailField.nextElementSibling;
    
    if (!email) {
        emailField.classList.add('is-invalid');
        emailField.classList.remove('is-valid');
        if (feedback) feedback.textContent = 'Email is required';
        return false;
    } else if (!emailRegex.test(email)) {
        emailField.classList.add('is-invalid');
        emailField.classList.remove('is-valid');
        if (feedback) feedback.textContent = 'Please enter a valid email address';
        return false;
    } else {
        emailField.classList.remove('is-invalid');
        emailField.classList.add('is-valid');
        if (feedback) feedback.textContent = '';
        return true;
    }
}

// Submit form with EmailJS and spam protection
function submitFormWithEmailJS() {
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    if (!submitBtn || !nameInput || !emailInput || !messageInput) return;
    
    // Spam protection - check cooldown
    const currentTime = Date.now();
    if (currentTime - lastSubmitTime < COOLDOWN_TIME) {
        showToast('Please wait before sending another message.', 'error');
        return;
    }
    
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...';
    submitBtn.disabled = true;
    
    // Prepare template parameters
    const templateParams = {
        from_name: nameInput.value.trim(),
        from_email: emailInput.value.trim(),
        message: messageInput.value.trim()
    };
    
    // Send email using EmailJS
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
            
            // Reset form
            document.getElementById('contactForm').reset();
            
            // Remove validation classes
            const inputs = document.querySelectorAll('#contactForm .form-control');
            inputs.forEach(input => {
                input.classList.remove('is-valid', 'is-invalid');
            });
            
            // Update last submit time
            lastSubmitTime = currentTime;
        })
        .catch(function(error) {
            console.error('FAILED...', error);
            showToast('Failed to send message. Please try again or contact me directly.', 'error');
        })
        .finally(function() {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast-notification');
    existingToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `toast-notification alert alert-dismissible fade show position-fixed ${type === 'success' ? 'toast-success' : 'toast-error'}`;
    toast.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px; border-radius: 12px;';
    toast.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi ${type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2"></i>
            <div>${message}</div>
            <button type="button" class="btn-close btn-close-white ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.remove();
        }
    }, 5000);
}

// Setup scroll effects
function setupScrollEffects() {
    // Parallax effect for floating shapes
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelectorAll('.floating-shape');
        
        shapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            shape.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Setup download button
function setupDownloadButton() {
    const downloadBtn = document.getElementById('downloadBtn');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create a temporary link for download
            const link = document.createElement('a');
            link.href = 'assets/resume.pdf'; // Update with actual resume path
            link.download = 'Gokul_K_Resume.pdf';
            
            // Trigger download
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Show notification
            showToast('Resume download started!', 'success');
        });
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Optimized scroll handler
const optimizedScrollHandler = throttle(function() {
    updateActiveNavigation();
}, 100);

window.addEventListener('scroll', optimizedScrollHandler);

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = bootstrap.Modal.getInstance(document.getElementById('projectModal'));
        if (modal) {
            modal.hide();
        }
    }
});

// Touch device optimizations
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// Error handling for missing images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vdCBmb3VuZDwvdGV4dD48L3N2Zz4=';
        e.target.alt = 'Image not found';
    }
}, true);

// Console welcome message
console.log('%c👋 Welcome to Gokul K\'s Portfolio!', 'color: #8b5cf6; font-size: 16px; font-weight: bold;');
console.log('%cTo set up EmailJS:', 'color: #4a5568; font-size: 12px;');
console.log('%c1. Replace EMAILJS_PUBLIC_KEY with your actual public key', 'color: #4a5568; font-size: 12px;');
console.log('%c2. Replace EMAILJS_SERVICE_ID with your Gmail service ID', 'color: #4a5568; font-size: 12px;');
console.log('%c3. Replace EMAILJS_TEMPLATE_ID with your template ID', 'color: #4a5568; font-size: 12px;');