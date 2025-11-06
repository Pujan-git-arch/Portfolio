document.addEventListener('DOMContentLoaded', function() {
    // This function runs once the entire HTML document has been completely loaded and parsed.
    // It's the best practice to put all your JavaScript logic inside this listener.

    // --- Preloader Functionality ---
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        // If a preloader element exists on the page
        window.addEventListener('load', function() {
            // When the entire page (including images, scripts, etc.) has loaded
            preloader.classList.add('fade-out'); // Add class to trigger CSS fade-out animation
            setTimeout(() => {
                preloader.style.display = 'none'; // Hide the preloader after the fade-out
                document.body.style.overflow = 'auto'; // Re-enable scrolling on the body
            }, 500); // Wait for 500ms, matching the CSS transition duration
        });
    } else {
        document.body.style.overflow = 'auto'; // If no preloader, ensure scrolling is enabled by default
    }

    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link'); // Select all individual navigation links

    if (menuToggle && navLinks) {
        // Check if both the menu toggle and nav links exist
        menuToggle.addEventListener('click', function() {
            // Toggle 'active' class on menu toggle for animation (hamburger to cross)
            this.classList.toggle('active');
            // Toggle 'active' class on nav links to show/hide mobile menu
            navLinks.classList.toggle('active');
            // Toggle 'no-scroll' class on body to prevent background scrolling when menu is open
            document.body.classList.toggle('no-scroll');
        });

        // Add event listener to each nav link to close the menu when a link is clicked
        navLinksItems.forEach(item => {
            item.addEventListener('click', function() {
                menuToggle.classList.remove('active'); // Reset menu toggle icon
                navLinks.classList.remove('active'); // Hide mobile menu
                document.body.classList.remove('no-scroll'); // Re-enable body scroll
            });
        });
    }

    // --- Sticky Navigation Bar ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            // Add 'scrolled' class to navbar when user scrolls down more than 50px
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled'); // Remove 'scrolled' class when at top
            }
        });
    }

    // --- Hero Section Typing Effect (using Typed.js library) ---
    const typedTextElement = document.querySelector('.typed-text');
    if (typedTextElement) {
        new Typed('.typed-text', {
            strings: ["Web Developer", "Freelancer", "Problem Solver"], // Added a third role for variety
            typeSpeed: 70, // Speed of typing
            backSpeed: 40, // Speed of deleting
            backDelay: 1500, // Delay before starting to delete
            loop: true, // Loop the animation indefinitely
            showCursor: true, // Show the typing cursor
            cursorChar: '|', // Character for the cursor
        });
    }

    // --- About Section Tabs Functionality ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove 'active' class from all buttons and content
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                // Add 'active' class to the clicked button
                button.classList.add('active');

                // Get the target content ID from the 'data-tab' attribute of the button
                const targetId = button.dataset.tab;
                // Find the corresponding content element using the 'data-tab' attribute
                const targetContent = document.querySelector(`.tab-content[data-tab="${targetId}"]`);

                // Add 'active' class to the target content to display it
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
        // Simulate a click on the first tab button to activate it by default on page load
        tabButtons[0]?.click(); // The '?' is optional chaining, prevents error if button[0] doesn't exist
    }

    // --- Skills Section Progress Bars Animation ---
    const skillsSection = document.querySelector('#skills');
    const skillProgressBars = document.querySelectorAll('.skills-grid .progress-bar');

    const animateProgressBars = () => {
        skillProgressBars.forEach(progressBar => {
            const level = progressBar.getAttribute('data-level'); // Get skill level from data-level attribute (e.g., "95")
            progressBar.style.width = `${level}%`; // Set the width of the progress bar, triggering CSS transition
        });
    };

    if (skillsSection && skillProgressBars.length > 0) {
        // Use Intersection Observer to animate bars when the skills section comes into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // If the skills section is visible
                    animateProgressBars(); // Trigger the animation
                    observer.unobserve(skillsSection); // Stop observing once animated
                }
            });
        }, {
            threshold: 0.5 // Trigger when 50% of the section is visible
        });
        observer.observe(skillsSection); // Start observing the skills section
    }

    // --- Project Filtering (Simplified for only one project) ---
    // Although you only have one project, the filtering logic is kept here for future expansion.
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove 'active' class from all filter buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add 'active' class to the clicked button
                button.classList.add('active');

                const filterValue = button.dataset.filter; // Get the filter value (e.g., 'all', 'web')

                projectCards.forEach(card => {
                    // Get categories of the project card, split by space if multiple
                    const categories = card.dataset.category ? card.dataset.category.split(' ') : [];
                    if (filterValue === 'all' || categories.includes(filterValue)) {
                        card.style.display = 'block'; // Show the card
                    } else {
                        card.style.display = 'none'; // Hide the card
                    }
                });
            });
        });
        // Automatically click the 'All' filter button on page load
        document.querySelector('.filter-btn[data-filter="all"]')?.click();
    }

    // --- Back to Top Button Functionality ---
    const backToTopBtn = document.querySelector('.back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            // Show button when scrolled down more than 300px, hide otherwise
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior (page jump)
            // Smoothly scroll to the top of the page
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Smooth Scrolling for all Internal Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default jump behavior

            const targetId = this.getAttribute('href'); // Get the href value (e.g., "#about")
            if (targetId === '#') return; // Ignore if href is just "#"

            const targetElement = document.querySelector(targetId); // Find the target element
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth' // Smooth scroll to the target element
                });
            }
        });
    });

    // --- Active Navigation Link on Scroll ---
    const sections = document.querySelectorAll('section[id]'); // All sections with an ID
    const navLinksHash = document.querySelectorAll('.nav-links a.nav-link'); // All navigation links

    window.addEventListener('scroll', () => {
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop; // Top position of the section
            const sectionHeight = section.clientHeight; // Height of the section
            // Determine if the current scroll position is within this section
            // (Adjusted to activate when scroll position is slightly above the section's top)
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute('id'); // Get the ID of the current section
            }
        });

        navLinksHash.forEach(link => {
            link.classList.remove('active'); // Remove 'active' from all links
            // If the link's href matches the current section's ID, add 'active'
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });

    // --- Contact Form Label Animation ---
    // Makes labels float above the input when input is focused or has a value
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
        const label = input.nextElementSibling; // Assumes label is the next sibling element

        if (label && label.tagName === 'LABEL') {
            // If input already has a value on page load (e.g., browser autofill)
            if (input.value !== '') {
                label.classList.add('active-label');
            }

            input.addEventListener('focus', () => {
                label.classList.add('active-label'); // Add 'active-label' on focus
            });

            input.addEventListener('blur', () => {
                if (input.value === '') {
                    label.classList.remove('active-label'); // Remove 'active-label' on blur if no value
                }
            });
        }
    });

    // --- Dynamic "Hire Me" and "Contact Me" Button Actions ---
    const hireMeBtn = document.getElementById('hireMeBtn');
    const contactBtn = document.getElementById('contactBtn');

    if (hireMeBtn) {
        hireMeBtn.addEventListener('click', () => {
            // Smooth scroll to the contact section when "Hire Me" is clicked
            document.querySelector('#contact').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            // Smooth scroll to the contact section when "Contact Me" is clicked
            document.querySelector('#contact').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // --- Download CV Button ---
    const resumeBtn = document.getElementById('resumeBtn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            // **IMPORTANT: Replace 'path/to/your/resume.pdf' with the actual path to your CV file**
            window.open('path/to/your/resume.pdf', '_blank');
        });
    }

    // --- Contact Form Submission (Automatic Mail using Formspree.io) ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent the default form submission behavior (page reload)

            const form = e.target;
            const formData = new FormData(form); // Get form data as key-value pairs

            // **CRUCIAL STEP: Replace 'your_form_id' with your actual Formspree form ID.**
            // 1. Go to https://formspree.io/ and create a free account.
            // 2. Create a new form and copy the endpoint URL (e.g., https://formspree.io/f/your_form_id).
            // This service handles receiving the form data and emailing it to you.
            const formspreeUrl = 'https://formspree.io/f/xjkpqyoj';

            fetch(formspreeUrl, {
                    method: 'POST', // Use POST method to send data
                    body: formData, // Send the form data
                    headers: {
                        'Accept': 'application/json' // Request JSON response
                    }
                })
                .then(response => {
                    if (response.ok) {
                        // If the response is successful (status 200-299)
                        alert('Your message has been sent successfully!');
                        form.reset(); // Clear all form fields
                        // Also reset the 'active-label' class for cleared inputs
                        document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
                            const label = input.nextElementSibling;
                            if (label && label.tagName === 'LABEL') {
                                label.classList.remove('active-label');
                            }
                        });
                    } else {
                        // If there was an error with the submission
                        response.json().then(data => {
                            if (Object.hasOwnProperty.call(data, 'errors')) {
                                // Display specific error messages from Formspree if available
                                alert(data["errors"].map(error => error["message"]).join(", "));
                            } else {
                                alert('Oops! There was a problem sending your message.');
                            }
                        });
                    }
                })
                .catch(error => {
                    // Catch any network errors
                    console.error('Error:', error);
                    alert('Oops! An error occurred. Please try again later.');
                });

           
        });
    }

    // --- Dynamic Floating Tech Logos in Hero Section ---
    // This generates the subtle, randomly floating tech icons in the background.
    const floatingTechContainer = document.querySelector('.floating-tech');
    // Your current tech stack for the floating icons (Font Awesome classes)
    const techIcons = [
        '<i class="fab fa-html5"></i>',
        '<i class="fab fa-css3-alt"></i>',
        '<i class="fab fa-js-square"></i>',
        '<i class="fab fa-php"></i>',
        '<i class="fas fa-database"></i>', // Generic database icon for MySQL
        '<i class="fab fa-git-alt"></i>',
        '<i class="fab fa-react"></i>' // Added React icon
    ];

    if (floatingTechContainer) {
        floatingTechContainer.innerHTML = ''; // Clear any existing static icons in the container
        // Generate a number of dynamic floating icons
        for (let i = 0; i < 25; i++) { // Increased to 25 for more visual interest
            const icon = document.createElement('div');
            icon.classList.add('tech-icon');
            // Select a random icon from your techIcons array
            icon.innerHTML = techIcons[Math.floor(Math.random() * techIcons.length)];
            // Randomize starting horizontal position
            icon.style.left = `${Math.random() * 100}%`;
            // Randomize animation duration (to make them float at different speeds)
            icon.style.animationDuration = `${15 + Math.random() * 10}s`;
            // Stagger animation start times (negative delay means they start 'in the middle' of their cycle)
            icon.style.animationDelay = `${Math.random() * -10}s`;
            // Randomize initial opacity (to make some more subtle)
            icon.style.opacity = `${0.05 + Math.random() * 0.15}`; // Very subtle opacity
            floatingTechContainer.appendChild(icon);
        }
    }

    // --- Initialize AOS (Animate On Scroll) Library ---
    // AOS.init() should be called after all DOM elements are in place for proper detection.
    AOS.init({
        duration: 800, // Animation duration in milliseconds
        once: true, // Whether animation should happen only once while scrolling down
        offset: 50, // Offset (in px) from the original trigger point
        delay: 0, // Initial delay before animation starts
    });

    // --- Particles.js Initialization ---
    // Check if particlesJS library is loaded before attempting to initialize it.
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            // Configuration for particles.js (you can customize this further)
            "particles": {
                "number": {
                    "value": 100, // Increased number of particles
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#A78BFA" // Changed to match your primary color
                },
                "shape": {
                    "type": "circle", // Shape of particles
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                    "polygon": {
                        "nb_sides": 5
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": false,
                    "anim": {
                        "enable": false,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150, // Distance for lines to connect
                    "color": "#A78BFA", // Changed to match your primary color
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 6, // Speed of particles movement
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab" // Particles follow mouse on hover
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push" // New particles on click
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 1
                        }
                    },
                    "bubble": {
                        "distance": 400,
                        "size": 40,
                        "duration": 2,
                        "opacity": 8,
                        "speed": 3
                    },
                    "repulse": {
                        "distance": 200,
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    },
                    "remove": {
                        "particles_nb": 2
                    }
                }
            },
            "retina_detect": true
        });
    }

    // --- Enhanced visual effects ---
    
    // Add enhanced-card class to project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.classList.add('enhanced-card');
    });
    
    // Add highlight-animation to section titles
    document.querySelectorAll('.section-header .title').forEach(title => {
        title.classList.add('highlight-animation');
    });
    
    // Add section-enhanced class to all sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('section-enhanced');
    });

    // --- Tech badge positioning fix ---
    // This ensures tech badges stay within the image wrapper on smaller screens
    function adjustTechBadgePosition() {
        const imageWrapper = document.querySelector('.image-wrapper');
        if (imageWrapper && window.innerWidth < 768) {
            const wrapperWidth = imageWrapper.offsetWidth;
            const badgeSize = 60; // 6rem = 60px
            const margin = 10; // 10px margin from edges
            
            document.querySelectorAll('.tech-badge').forEach(badge => {
                badge.style.width = `${badgeSize}px`;
                badge.style.height = `${badgeSize}px`;
            });
        }
    }
    
    // Run on load and resize
    window.addEventListener('load', adjustTechBadgePosition);
    window.addEventListener('resize', adjustTechBadgePosition);

}); // End of DOMContentLoaded listener