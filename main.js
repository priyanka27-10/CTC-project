/* ==========================================
   CTC Computer Education JS Interactions
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Hamburger Menu Toggle
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const header = document.querySelector('.header');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link, .nav-cta');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Header Scroll Styling
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Back to Top Button
    const backToTopBtn = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    // 4. Stats Counter Count-up Animation
    const stats = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.stats-section');
    let counted = false;

    const countUp = () => {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds animation
            const stepTime = Math.abs(Math.floor(duration / target));
            let current = 0;

            const increment = target > 100 ? 50 : 1; // Faster step size for large targets

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (target === 5000 ? '+' : (target === 15 ? '+' : (target === 25 ? '+' : '%')));
                    clearInterval(timer);
                } else {
                    stat.textContent = current;
                }
            }, stepTime);
        });
    };

    // Observer to trigger countUp when section is visible
    if (statsSection && 'IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    countUp();
                    counted = true;
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    } else if (statsSection) {
        // Fallback for old browsers
        countUp();
    }

    // 5. Scroll Active Link Highlight
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    const highlightMenu = () => {
        let scrollPos = window.scrollY + 120; // offset header height

        sections.forEach(section => {
            if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
                const currentId = section.getAttribute('id');
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${currentId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    };
    window.addEventListener('scroll', highlightMenu);

    // 6. Intersection Observer for Scroll Fade-in / Slide-up Animations
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    if ('IntersectionObserver' in window) {
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('animate-active');
                    }, delay);
                    animationObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        animatedElements.forEach(el => {
            animationObserver.observe(el);
        });
    } else {
        // Fallback for older browsers
        animatedElements.forEach(el => el.classList.add('animate-active'));
    }

    // 7. Course Database & Explorer Modal
    const courseData = {
        programming: {
            title: "Computer Applications & Programming",
            desc: "Develop core computing literacy, office productivity, accounting operations, and high-level programming capabilities.",
            courses: [
                {
                    code: "DCA",
                    name: "Diploma in Computer Applications",
                    duration: "6 Months",
                    skills: "PC Software (MS Word, Excel, PowerPoint), Windows OS, Tally Prime (GST Accountancy), HTML basics & Web Essentials."
                },
                {
                    code: "DCP",
                    name: "Diploma in Computer Programming",
                    duration: "6 Months",
                    skills: "Logic Building, Programming in C language, Object-Oriented Programming in C++, Core Java, and Database management concepts."
                },
                {
                    code: "HDCA",
                    name: "Higher Diploma in Computer Applications",
                    duration: "1 Year",
                    skills: "Office automation suites, Web Development (HTML5, CSS3, JavaScript), Programming in C++, Tally Prime with GST, Visual Basic .NET, and System analysis."
                },
                {
                    code: "PGDCA",
                    name: "Post Graduate Diploma in Computer Applications",
                    duration: "1 Year",
                    skills: "Advanced IT Concepts, DBMS (Oracle/SQL Server), Object-Oriented Analysis & Design, Programming with Java, Web Programming, Software Engineering, and Practical Capstone Projects."
                },
                {
                    code: "PCP",
                    name: "Professional Computer Program",
                    duration: "3 Months",
                    skills: "Fast-track corporate computer training covering MS Office suite, advanced Internet applications, e-governance, digital security, and utility software."
                }
            ]
        },
        multimedia: {
            title: "Multimedia & Creative Design",
            desc: "Learn publication layout design, photo editing, graphic styling, 2D animations, and digital layout creations.",
            courses: [
                {
                    code: "DTP",
                    name: "Diploma in Desktop Publishing",
                    duration: "6 Months",
                    skills: "Graphic software suites including Adobe Photoshop (photo retouching), CorelDraw (vector arts), Adobe PageMaker (page layouts), regional language Tamil/English typing tools."
                },
                {
                    code: "DMP",
                    name: "Diploma in Multimedia Programming",
                    duration: "6 Months",
                    skills: "Vector Graphic illustrations, Photoshop designs, 2D Animation principles, Audio editing tools, Premiere Pro video editing, and interactive media creations."
                },
                {
                    code: "ADMP",
                    name: "Advanced Diploma in Multimedia Programming",
                    duration: "1 Year",
                    skills: "Professional 3D Modeling and Character Animation, After Effects VFX & compositing, advanced digital cinematography cuts, UX/UI website structures, and complete portfolio development."
                }
            ]
        },
        hardware: {
            title: "Hardware & Network Engineering",
            desc: "Gain hands-on skills in PC assembling, troubleshooting, configuring OS setups, and understanding basic network topologies.",
            courses: [
                {
                    code: "DCHE",
                    name: "Diploma in Computer Hardware Engineering",
                    duration: "6 Months",
                    skills: "Computer microprocessor architecture, assembling desktop systems, BIOS configurations, operating systems deployment (Windows/Linux), virus removal, basic troubleshooting, and device driver setups."
                },
                {
                    code: "COA",
                    name: "Computer on Office Automation (Government Approved)",
                    duration: "6 Months",
                    skills: "Comprehensive training aligned with the Tamil Nadu Government syllabus. Focuses on MS Office, OpenOffice tools, Tamil & English typing speeds, e-governance, and operating system basics."
                }
            ]
        },
        certifications: {
            title: "Professional Certifications & Engineering",
            desc: "Accelerate your resume value with highly demanded corporate networking and CAD design credentials.",
            courses: [
                {
                    code: "CCNE",
                    name: "Certified Computer Network Engineer",
                    duration: "6 Months",
                    skills: "Advanced networking fundamentals, IP addressing/subnetting, Cisco router config, LAN switches, routing protocols (OSPF, EIGRP), security configurations, and WAN setups."
                },
                {
                    code: "MCSE",
                    name: "Microsoft Certified Systems Engineer",
                    duration: "6 Months",
                    skills: "Enterprise systems administration, configuring Windows Server, managing Active Directory services, group policies, DNS/DHCP setup, and cloud server basics."
                },
                {
                    code: "MCP",
                    name: "Microsoft Certified Professional",
                    duration: "3 Months",
                    skills: "Focused training to crack specific Microsoft exams in cloud computing, server essentials, or system configuration."
                },
                {
                    code: "ACP",
                    name: "Autodesk Certified Professional (AutoCAD)",
                    duration: "3 Months",
                    skills: "In partnership with Vision Cadd. AutoCAD 2D drafting, 3D solid modeling, architectural and structural drawing standards, blueprints development, and mechanical design drafts."
                }
            ]
        }
    };

    const courseCards = document.querySelectorAll('.course-card');
    const courseModal = document.getElementById('courseModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalBody = document.getElementById('modalBody');

    const openCourseModal = (categoryKey) => {
        const data = courseData[categoryKey];
        if (!data) return;

        // Build Modal Content
        let coursesHTML = '';
        data.courses.forEach(c => {
            coursesHTML += `
                <div class="modal-course-item">
                    <div class="modal-course-header">
                        <span class="modal-course-code">${c.code}</span>
                        <span class="modal-course-duration"><i class="fa-regular fa-clock"></i> ${c.duration}</span>
                    </div>
                    <div class="modal-course-fullname">${c.name}</div>
                    <div class="modal-course-skills"><strong>Key Modules:</strong> ${c.skills}</div>
                </div>
            `;
        });

        modalBody.innerHTML = `
            <h3 class="modal-course-title">${data.title}</h3>
            <p class="modal-course-desc">${data.desc}</p>
            <div class="modal-course-list">
                ${coursesHTML}
            </div>
            <div class="text-center">
                <a href="#enquiry" class="btn btn-primary" id="modalEnquireBtn">Enquire For This Category <i class="fa-solid fa-paper-plane"></i></a>
            </div>
        `;

        courseModal.classList.add('active');
        courseModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // prevent background scrolling

        // Handle inner modal CTA click
        const modalEnquireBtn = document.getElementById('modalEnquireBtn');
        modalEnquireBtn.addEventListener('click', () => {
            closeCourseModal();
            // Pre-select interest in enquiry select box
            const selectCourse = document.getElementById('studentCourse');
            if (selectCourse) {
                // Find matching optgroup or code
                for (let option of selectCourse.options) {
                    if (option.value === data.courses[0].code) {
                        selectCourse.value = option.value;
                        break;
                    }
                }
            }
        });
    };

    const closeCourseModal = () => {
        courseModal.classList.remove('active');
        courseModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto'; // restore background scrolling
    };

    courseCards.forEach(card => {
        card.addEventListener('click', () => {
            const categoryKey = card.getAttribute('data-category');
            openCourseModal(categoryKey);
        });
    });

    if (modalOverlay) modalOverlay.addEventListener('click', closeCourseModal);
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCourseModal);

    // Close modal with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && courseModal.classList.contains('active')) {
            closeCourseModal();
        }
    });


    // 8. Testimonials Carousel Slider
    const testimonialsSlider = document.getElementById('testimonialsSlider');
    const prevBtn = document.getElementById('sliderPrevBtn');
    const nextBtn = document.getElementById('sliderNextBtn');
    const dotsContainer = document.getElementById('sliderDots');

    if (testimonialsSlider && prevBtn && nextBtn) {
        const slides = document.querySelectorAll('.testimonial-slide');
        const slideCount = slides.length;
        let currentIndex = 0;
        let slideInterval;

        // Create Dots
        slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(idx));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.slider-dot');

        const updateDots = () => {
            dots.forEach((dot, idx) => {
                if (idx === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };

        const goToSlide = (index) => {
            currentIndex = index;
            if (currentIndex < 0) {
                currentIndex = slideCount - 1;
            } else if (currentIndex >= slideCount) {
                currentIndex = 0;
            }
            
            slides.forEach(slide => {
                slide.style.transform = `translateX(-${currentIndex * 100}%)`;
            });
            updateDots();
            resetAutoPlay();
        };

        const nextSlide = () => {
            goToSlide(currentIndex + 1);
        };

        const prevSlide = () => {
            goToSlide(currentIndex - 1);
        };

        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);

        // Auto play testimonials
        const startAutoPlay = () => {
            slideInterval = setInterval(nextSlide, 5000); // changes slide every 5 seconds
        };

        const resetAutoPlay = () => {
            clearInterval(slideInterval);
            startAutoPlay();
        };

        startAutoPlay();
    }


    // 9. Enquiry Form Validation & Conversion Hooks
    const enquiryForm = document.getElementById('enquiryForm');
    const formSuccessBox = document.getElementById('formSuccessBox');
    const resetFormBtn = document.getElementById('resetFormBtn');

    if (enquiryForm) {
        // Field inputs
        const nameInput = document.getElementById('studentName');
        const mobileInput = document.getElementById('studentMobile');
        const emailInput = document.getElementById('studentEmail');
        const courseInput = document.getElementById('studentCourse');

        // Error message text containers
        const nameError = document.getElementById('nameError');
        const mobileError = document.getElementById('mobileError');
        const emailError = document.getElementById('emailError');
        const courseError = document.getElementById('courseError');

        // Simple validations
        const validateName = () => {
            const val = nameInput.value.trim();
            if (val.length < 3) {
                nameError.textContent = 'Name must be at least 3 letters.';
                nameError.style.display = 'block';
                nameInput.style.borderColor = '#ef4444';
                return false;
            } else {
                nameError.style.display = 'none';
                nameInput.style.borderColor = '';
                return true;
            }
        };

        const validateMobile = () => {
            const val = mobileInput.value.trim();
            const mobileRegex = /^[6-9]\d{9}$/; // Starts with 6,7,8,9 and contains 10 digits
            if (!mobileRegex.test(val)) {
                mobileError.textContent = 'Enter a valid 10-digit mobile number.';
                mobileError.style.display = 'block';
                mobileInput.style.borderColor = '#ef4444';
                return false;
            } else {
                mobileError.style.display = 'none';
                mobileInput.style.borderColor = '';
                return true;
            }
        };

        const validateEmail = () => {
            const val = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (val && !emailRegex.test(val)) {
                emailError.textContent = 'Enter a valid email address.';
                emailError.style.display = 'block';
                emailInput.style.borderColor = '#ef4444';
                return false;
            } else {
                emailError.style.display = 'none';
                emailInput.style.borderColor = '';
                return true;
            }
        };

        const validateCourse = () => {
            if (!courseInput.value) {
                courseError.textContent = 'Please choose a course category.';
                courseError.style.display = 'block';
                courseInput.style.borderColor = '#ef4444';
                return false;
            } else {
                courseError.style.display = 'none';
                courseInput.style.borderColor = '';
                return true;
            }
        };

        // Realtime validation feedback
        nameInput.addEventListener('input', validateName);
        mobileInput.addEventListener('input', validateMobile);
        emailInput.addEventListener('input', validateEmail);
        courseInput.addEventListener('change', validateCourse);

        // Submit listener
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Run validation check
            const isNameValid = validateName();
            const isMobileValid = validateMobile();
            const isEmailValid = validateEmail();
            const isCourseValid = validateCourse();

            if (isNameValid && isMobileValid && isEmailValid && isCourseValid) {
                const name = nameInput.value.trim();
                const mobile = mobileInput.value.trim();
                const email = emailInput.value.trim();
                const course = courseInput.value;
                const message = document.getElementById('studentMessage').value.trim();

                // Save data to mock console database
                console.log('--- ENQUIRY SUBMISSION DATA ---');
                console.log(`Name: ${name}`);
                console.log(`Mobile: ${mobile}`);
                console.log(`Email: ${email}`);
                console.log(`Course Selected: ${course}`);
                console.log(`Message: ${message}`);
                console.log('-------------------------------');

                // Visual transitions (Submit success animation)
                enquiryForm.style.opacity = '0';
                setTimeout(() => {
                    enquiryForm.style.display = 'none';
                    formSuccessBox.style.display = 'flex';
                    formSuccessBox.style.opacity = '1';
                }, 300);

                // Option to trigger WhatsApp redirect containing enquiry detail
                const waMessage = `Hello CTC Computer Education, I am submitting a course enquiry:\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}\nCourse: ${course}\nMessage: ${message}`;
                const encodedWaMessage = encodeURIComponent(waMessage);
                const waUrl = `https://wa.me/919003793753?text=${encodedWaMessage}`;

                // Append small button inside success box to open WhatsApp
                const existingWaLink = document.getElementById('successWaLink');
                if (existingWaLink) existingWaLink.remove();

                const waBtn = document.createElement('a');
                waBtn.id = 'successWaLink';
                waBtn.href = waUrl;
                waBtn.target = '_blank';
                waBtn.rel = 'noopener';
                waBtn.className = 'btn btn-whatsapp mt-3';
                waBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i> Speed up on WhatsApp';
                
                // insert it before the reset button
                formSuccessBox.insertBefore(waBtn, resetFormBtn);
            }
        });

        // Form Reset button inside success box
        if (resetFormBtn) {
            resetFormBtn.addEventListener('click', () => {
                enquiryForm.reset();
                
                formSuccessBox.style.display = 'none';
                enquiryForm.style.display = 'flex';
                setTimeout(() => {
                    enquiryForm.style.opacity = '1';
                }, 50);

                // Remove error stylings
                nameInput.style.borderColor = '';
                mobileInput.style.borderColor = '';
                emailInput.style.borderColor = '';
                courseInput.style.borderColor = '';
            });
        }
    }
});
