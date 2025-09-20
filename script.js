// Field Medic Website JavaScript
// Handles mobile navigation, scroll effects, form validation, and interactive elements

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileNavigation();
    initSmoothScroll();
    initScrollRevealAnimations();
    initExpandablePanels();
    initFormValidation();
    initChecklistDownloads();
    initNewsletterForm();
    initReducedMotionSupport();
});

// Mobile Navigation Toggle
function initMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!navToggle || !navMenu) return;
    
    navToggle.addEventListener('click', function() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        
        // Toggle ARIA state
        navToggle.setAttribute('aria-expanded', !isExpanded);
        
        // Toggle menu visibility
        navMenu.classList.toggle('active');
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Smooth Scroll for Anchor Links
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                event.preventDefault();
                
                const headerOffset = 100; // Account for fixed header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Reveal Animations using Intersection Observer
function initScrollRevealAnimations() {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Elements to animate on scroll
    const animateElements = document.querySelectorAll('.content-section, .gear-category, .guide-section, .scenario-card, .tip-card');
    
    animateElements.forEach(element => {
        // Set initial state
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        observer.observe(element);
    });
}

// Expandable Panels (for gear specs and guide sections)
function initExpandablePanels() {
    const toggleButtons = document.querySelectorAll('.spec-toggle, .expand-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            if (!targetContent) return;
            
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            // Toggle ARIA state
            this.setAttribute('aria-expanded', !isExpanded);
            
            // Toggle content visibility
            if (!isExpanded) {
                targetContent.classList.add('expanded');
                // Calculate and set max-height for smooth animation
                targetContent.style.maxHeight = targetContent.scrollHeight + 'px';
            } else {
                targetContent.classList.remove('expanded');
                targetContent.style.maxHeight = '0';
            }
        });
    });
}

// Form Validation
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');
    
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let isValid = true;
        
        // Validate name
        if (!validateRequired(nameField)) {
            showError(nameField, 'Name is required');
            isValid = false;
        } else {
            clearError(nameField);
        }
        
        // Validate email
        if (!validateRequired(emailField)) {
            showError(emailField, 'Email is required');
            isValid = false;
        } else if (!validateEmail(emailField.value)) {
            showError(emailField, 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError(emailField);
        }
        
        // Validate message
        if (!validateRequired(messageField)) {
            showError(messageField, 'Message is required');
            isValid = false;
        } else {
            clearError(messageField);
        }
        
        if (isValid) {
            // Simulate successful form submission
            showToast('Message sent successfully! We will respond within 24 hours.');
            contactForm.reset();
        }
    });
    
    // Real-time validation
    nameField?.addEventListener('blur', () => validateField(nameField, 'Name is required'));
    emailField?.addEventListener('blur', () => validateEmailField(emailField));
    messageField?.addEventListener('blur', () => validateField(messageField, 'Message is required'));
}

// Field Validation Helpers
function validateRequired(field) {
    return field.value.trim() !== '';
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateField(field, errorMessage) {
    if (!validateRequired(field)) {
        showError(field, errorMessage);
        return false;
    } else {
        clearError(field);
        return true;
    }
}

function validateEmailField(field) {
    if (!validateRequired(field)) {
        showError(field, 'Email is required');
        return false;
    } else if (!validateEmail(field.value)) {
        showError(field, 'Please enter a valid email address');
        return false;
    } else {
        clearError(field);
        return true;
    }
}

function showError(field, message) {
    field.classList.add('error');
    const errorElement = document.getElementById(field.name + '-error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('visible');
    }
}

function clearError(field) {
    field.classList.remove('error');
    const errorElement = document.getElementById(field.name + '-error');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('visible');
    }
}

// Toast Notification System
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = toast?.querySelector('.toast-message');
    
    if (!toast || !toastMessage) return;
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
    
    // Hide on click
    toast.addEventListener('click', () => {
        toast.classList.remove('show');
    });
}

// Checklist Download Functionality
function initChecklistDownloads() {
    // This function is called by the download buttons in training.html
    window.downloadChecklist = function(scenarioType) {
        const checklists = {
            'urban-casualty': `URBAN DOWNED CASUALTY - TRAINING CHECKLIST

SCENARIO: Single-officer response to unconscious subject in urban environment

PRE-DEPLOYMENT CHECKLIST:
□ Medical kit inspection complete
□ Communication equipment functional
□ Backup units notified
□ Route to medical facility identified

ON-SCENE ACTIONS:
□ Establish perimeter security
□ Check for responsiveness and breathing
□ Control any visible bleeding
□ Call for EMS backup
□ Monitor vitals and airway
□ Prepare for casualty handoff
□ Document incident details

EQUIPMENT REQUIRED:
- Personal protective equipment
- Medical kit with trauma supplies
- Communication device
- Documentation materials

SAFETY NOTES:
- Maintain situational awareness
- Never turn back on potential threats
- Ensure scene security before medical care

TIME OBJECTIVES:
- Initial assessment: <30 seconds
- EMS notification: <2 minutes
- Continuous monitoring until handoff

Generated by Field Medic Training System`,

            'rural-extraction': `RURAL EXTRACTION - TRAINING CHECKLIST

SCENARIO: Multi-casualty incident in remote terrain requiring helicopter evacuation

PRE-DEPLOYMENT CHECKLIST:
□ Team assignments confirmed
□ Extraction equipment inspected
□ GPS coordinates verified
□ Weather conditions assessed

ON-SCENE ACTIONS:
□ Conduct rapid triage assessment
□ Prioritize treatment by severity
□ Construct improvised transport devices
□ Establish secure landing zone
□ Mark LZ with visual signals
□ Coordinate with flight crew
□ Complete casualty handoff documentation

EQUIPMENT REQUIRED:
- Extended medical supplies
- Improvised stretcher materials
- Signaling devices (mirror, strobe)
- GPS navigation system
- Long-range communication

LZ REQUIREMENTS:
- Minimum 100x100 feet clear area
- Less than 15% slope
- No loose debris or hazards
- Wind direction indicators placed

COORDINATION PROTOCOLS:
- 9-line medical evacuation format
- Primary/alternate frequencies
- Ground-to-air communication procedures

Generated by Field Medic Training System`,

            'night-navigation': `NIGHT NAVIGATION & CASUALTY CARE - TRAINING CHECKLIST

SCENARIO: Low-visibility operations with minimal light signature requirements

PRE-DEPLOYMENT CHECKLIST:
□ Night vision equipment tested
□ Route plotted with alternate paths
□ Silent communication signals reviewed
□ Equipment secured for noise discipline

NAVIGATION ACTIONS:
□ Plot route to casualty grid coordinates
□ Navigate using dead reckoning
□ Locate casualty using minimal light
□ Conduct medical assessment by feel
□ Apply treatments with limited visibility
□ Plan concealed extraction route
□ Execute movement to extraction point

EQUIPMENT REQUIRED:
- Compass and pace count beads
- Red-lens flashlight (minimal use)
- Medical kit with tactile identification
- Noise-dampened movement gear
- Night vision compatible markers

LIGHT DISCIPLINE:
- No white light without authorization
- Red light only for critical tasks
- Shield all light sources from enemy
- Use natural illumination when possible

NOISE DISCIPLINE:
- Minimize equipment rattling
- Use hand/arm signals for communication
- Move during natural noise cover
- Avoid stepping on loose materials

MEDICAL PROCEDURES:
- Conduct assessments by touch
- Use pre-positioned supplies
- Mark treatment locations discreetly
- Maintain patient warmth and comfort

Generated by Field Medic Training System`,

            'mass-casualty': `MASS-CASUALTY STOPGAP - TRAINING CHECKLIST

SCENARIO: Multiple casualties with limited resources requiring rapid triage

COMMAND ESTABLISHMENT:
□ Establish incident command structure
□ Conduct primary triage on all casualties
□ Set up treatment areas by priority
□ Allocate medical supplies efficiently
□ Delegate tasks to available personnel
□ Maintain casualty tracking system
□ Prepare casualties for evacuation

TRIAGE CATEGORIES:
RED (Immediate): Life-threatening, salvageable
YELLOW (Delayed): Serious but stable
GREEN (Minor): Walking wounded
BLACK (Deceased): No vital signs

RESOURCE MANAGEMENT:
- Prioritize life-saving interventions
- Ration supplies based on survivability
- Utilize all available personnel
- Document resource allocation decisions

TREATMENT AREAS:
- Separate areas by triage category
- Clear ingress/egress routes
- Protection from environmental hazards
- Accessibility for evacuation vehicles

DOCUMENTATION:
- Casualty identification tags
- Treatment provided log
- Resource utilization tracking
- Timeline of key events

PSYCHOLOGICAL CONSIDERATIONS:
- Manage responder stress
- Provide clear task assignments
- Rotate personnel when possible
- Debrief after operations

SUCCESS METRICS:
- Time to complete triage: <15 minutes
- Resource wastage: <10%
- Casualty tracking accuracy: 100%
- Zero preventable deaths

Generated by Field Medic Training System`
        };
        
        const checklistContent = checklists[scenarioType];
        if (!checklistContent) return;
        
        // Create and trigger download
        const blob = new Blob([checklistContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        link.href = url;
        link.download = `${scenarioType}-checklist.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up the URL object
        URL.revokeObjectURL(url);
        
        // Show confirmation
        showToast(`${scenarioType.replace('-', ' ').toUpperCase()} checklist downloaded successfully!`);
    };
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const emailField = document.getElementById('newsletter-email');
        
        if (!emailField.value.trim()) {
            showToast('Please enter your email address');
            return;
        }
        
        if (!validateEmail(emailField.value)) {
            showToast('Please enter a valid email address');
            return;
        }
        
        // Simulate successful subscription
        showToast('Successfully subscribed to updates!');
        emailField.value = '';
    });
}

// Reduced Motion Support
function initReducedMotionSupport() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    function handleReducedMotionChange(event) {
        if (event.matches) {
            // Remove animations for users who prefer reduced motion
            document.documentElement.style.setProperty('--transition-fast', '0.01ms');
            document.documentElement.style.setProperty('--transition-normal', '0.01ms');
            document.documentElement.style.setProperty('--transition-slow', '0.01ms');
            
            // Disable scroll-based animations
            const animatedElements = document.querySelectorAll('[style*="opacity"], [style*="transform"]');
            animatedElements.forEach(element => {
                element.style.opacity = '1';
                element.style.transform = 'none';
            });
        }
    }
    
    // Initial check
    handleReducedMotionChange(prefersReducedMotion);
    
    // Listen for changes
    prefersReducedMotion.addEventListener('change', handleReducedMotionChange);
}

// Keyboard Navigation Enhancement
document.addEventListener('keydown', function(event) {
    // Handle Enter/Space on buttons that aren't form submissions
    if ((event.key === 'Enter' || event.key === ' ') && 
        (event.target.classList.contains('spec-toggle') || 
         event.target.classList.contains('expand-toggle'))) {
        event.preventDefault();
        event.target.click();
    }
    
    // Handle Escape key for closing modals/menus
    if (event.key === 'Escape') {
        const activeMenu = document.querySelector('.nav-menu.active');
        if (activeMenu) {
            activeMenu.classList.remove('active');
            document.querySelector('.nav-toggle').setAttribute('aria-expanded', 'false');
        }
        
        const visibleToast = document.querySelector('.toast.show');
        if (visibleToast) {
            visibleToast.classList.remove('show');
        }
    }
});

// Performance Optimization: Debounced Scroll Handler
let scrollTimeout;
window.addEventListener('scroll', function() {
    if (scrollTimeout) {
        cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = requestAnimationFrame(function() {
        // Update header background opacity based on scroll position
        const header = document.querySelector('.header');
        if (header) {
            const scrollTop = window.pageYOffset;
            const opacity = Math.min(scrollTop / 100, 0.95);
            header.style.background = `rgba(15, 23, 32, ${opacity})`;
        }
    });
});

// Error Handling for Missing Elements
function safeQuerySelector(selector, callback) {
    try {
        const element = document.querySelector(selector);
        if (element && callback) {
            callback(element);
        }
        return element;
    } catch (error) {
        console.warn(`Element not found: ${selector}`, error);
        return null;
    }
}

// Utility: Smooth height transitions for dynamic content
function smoothHeightTransition(element, callback) {
    const currentHeight = element.offsetHeight;
    
    // Set current height explicitly
    element.style.height = currentHeight + 'px';
    element.style.overflow = 'hidden';
    
    // Execute the callback (which changes content)
    if (callback) callback();
    
    // Get new height
    const newHeight = element.scrollHeight;
    
    // Animate to new height
    element.style.transition = 'height 0.3s ease';
    element.style.height = newHeight + 'px';
    
    // Clean up after animation
    setTimeout(() => {
        element.style.height = '';
        element.style.overflow = '';
        element.style.transition = '';
    }, 300);
}

// Initialize service worker for offline functionality (if needed in production)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker registration would go here for production deployment
        // navigator.serviceWorker.register('/sw.js');
    });
}