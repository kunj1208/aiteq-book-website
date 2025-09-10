document.addEventListener('DOMContentLoaded', () => {
    const bookContainer = document.querySelector('.book-container');
    const animatedCursor = document.querySelector('.animated-cursor');

    // --- Page Content Definitions ---
    const pageContent = [
        // Spread 0: Covers (Welcome / Logo & Tagline)
        {
            left: {
                title: "Welcome to Ai teq",
                content: `
                    <nav class="quick-links">
                        <ul>
                            <li><a href="#" data-link="about"><span class="menu-icon icon-about"></span>About Us</a></li>
                            <li><a href="#" data-link="services"><span class="menu-icon icon-services"></span>Our Services</a></li>
                            <li><a href="#" data-link="solutions"><span class="menu-icon icon-solutions"></span>Solutions</a></li>
                            <li><a href="#" data-link="contact"><span class="menu-icon icon-contact"></span>Contact Us</a></li>
                        </ul>
                    </nav>
                `,
                background: 'https://images.unsplash.com/photo-1542435503-956c469947f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
            },
            right: {
                  content: `
                    <img src="/AITEQ_Logos/1.png" alt="Company Logo" class="company-logo">
                  `,
                title: "Empowering Businesses Through Technology Consulting & Innovations",
                logoFirst: true, // This flag ensures the logo is rendered on top
                background: 'https://images.unsplash.com/photo-1558591873-199b0c2a8f89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
            }
        },
        // Spread 1: About Aiteq
        {
            left: {
                title: "About Aiteq",
                content: `
                    <div class="about-intro">
                        <p class="tagline">Your Partner in Growth & Transformation</p>
                        <p>At Aiteq, we bring together strategy, innovation, and expertise to help businesses navigate digital transformation. From Technology Consulting to AI-driven solutions, our team ensures your technology investments deliver measurable business impact.</p>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1507679799977-c91890333d45'
            },
            right: {
                title: "Who We Are",
                content: `
                    <div class="about-details">
                        <p>Aiteq is a technology and business consulting team dedicated to delivering future-ready solutions that drive sustainable growth. With a strong presence across industries such as banking, insurance, telecom, and mining, we combine deep domain expertise with cutting-edge technologies to help organizations adapt, innovate, and excel.</p>
                        <h3 class="subsection-title">Core Services</h3>
                        <ul class="icon-list">
                            <li class="icon-tech">Technology Consulting</li>
                            <li class="icon-business">Business Consulting</li>
                            <li class="icon-erp">ERP & Analytics</li>
                            <li class="icon-dev">Software Development</li>
                            <li class="icon-ai">AI Powered Solutions</li>
                        </ul>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1507679799977-c91890333d45'
            }
        },
        // Spread 2: Business Consulting - REVISED to Pillar Layout
        {
            left: {
                title: "Business Consulting",
                content: `
                    <div class="service-intro-box">
                       <h3>Building Resilient Business Foundations.</h3>
                       <p>We provide the architectural blueprints for success. Our consulting is built on solid pillars that support sustainable growth, operational excellence, and strategic market positioning.</p>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1531297484001-80022135d5a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
            },
            right: {
                title: "Our Core Consulting Pillars",
                content: `
                    <div class="pillars-container">
                        <div class="pillar-card">
                            <div class="feature-icon icon-strategy"></div>
                            <h4>Strategic Planning</h4>
                            <p>Crafting actionable roadmaps for market leadership and competitive advantage.</p>
                        </div>
                         <div class="pillar-card">
                            <div class="feature-icon icon-ops"></div>
                            <h4>Operational Excellence</h4>
                            <p>Streamlining workflows and optimizing processes to unlock hidden value and efficiency.</p>
                        </div>
                        <div class="pillar-card">
                            <div class="feature-icon icon-finance"></div>
                            <h4>Financial Advisory</h4>
                            <p>Advanced financial planning and cost management for stronger, sustainable profitability.</p>
                        </div>
                        <div class="pillar-card">
                            <div class="feature-icon icon-marketing"></div>
                            <h4>Market Growth</h4>
                            <p>Data-driven strategies to capture new opportunities and accelerate your growth engine.</p>
                        </div>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1531297484001-80022135d5a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
            }
        },
        // Spread 3: Technology Consulting - REVISED to Timeline Layout
        {
            left: {
                title: "Technology Consulting",
                content: `
                 <div class="service-intro-box">
                    <h3>Your Digital Transformation Roadmap.</h3>
                    <p>We guide your business through every stage of its technological evolution. Our structured approach ensures a seamless journey from initial strategy to final implementation and beyond.</p>
                </div>
                `,
                background: 'https://images.unsplash.com/photo-1587620962725-abab7fe65553?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
            },
            right: {
                title: "Our Transformation Journey",
                content: `
                    <div class="timeline-container">
                        <div class="timeline-item">
                            <div class="timeline-icon icon-selection"></div>
                            <div class="timeline-content">
                                <h4>Assessment & Strategy</h4>
                                <p>We start by analyzing your current IT landscape to build a future-proof technology roadmap aligned with your goals.</p>
                            </div>
                        </div>
                        <div class="timeline-item">
                            <div class="timeline-icon icon-custom-apps"></div>
                            <div class="timeline-content">
                                <h4>System Implementation</h4>
                                <p>Seamlessly integrating new enterprise architecture, from ERPs to custom software, for maximum impact.</p>
                            </div>
                        </div>
                        <div class="timeline-item">
                            <div class="timeline-icon icon-cloud"></div>
                            <div class="timeline-content">
                                <h4>Cloud & Infrastructure</h4>
                                <p>Migrating and optimizing your infrastructure for scalability, security, and cost-efficiency in the cloud.</p>
                            </div>
                        </div>
                         <div class="timeline-item">
                            <div class="timeline-icon icon-performance"></div>
                            <div class="timeline-content">
                                <h4>Performance & Growth</h4>
                                <p>We fine-tune your systems and processes, ensuring your technology continues to drive business growth.</p>
                            </div>
                        </div>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1587620962725-abab7fe65553?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
            }
        },
        // Spread 4: ERP & Analytics - REVISED
        {
            left: {
                title: "ERP & Analytics",
                content: `
                    <div class="service-intro-box">
                        <h3>Stop Wrestling with Siloed Data.</h3>
                        <p>Aiteq's ERP & Analytics practice unifies your operations, providing a single, reliable source of truth to drive intelligent decision-making across every department.</p>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1503676100570-e4b9f345330e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
            },
            right: {
                title: "Our Key Strengths",
                content: `
                     <div class="feature-grid two-cols dashboard-grid">
                        <div class="feature-card">
                            <div class="feature-icon icon-multi-platform"></div>
                            <h4>Multi-Platform Mastery</h4>
                            <p>Expertise in Oracle, SAP, and Acumatica ensures a vendor-agnostic, best-fit solution for your business.</p>
                        </div>
                         <div class="feature-card">
                            <div class="feature-icon icon-industry"></div>
                            <h4>Deep Industry Insight</h4>
                            <p>Our experience spans telecom, banking, and mining, ensuring we understand your unique challenges.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon icon-lifecycle"></div>
                            <h4>Full Lifecycle Support</h4>
                            <p>From assessment and implementation to upgrades and managed services, we are your long-term partner.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon icon-analytics"></div>
                            <h4>Actionable Analytics</h4>
                            <p>We transform your ERP into an intelligence hub for predictive, real-time insights that drive smarter decisions.</p>
                        </div>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1503676100570-e4b9f345330e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
            }
        },
        // Spread 5: Software Development - REVISED
        {
            left: {
                title: "Software Development ",
                content: `
                 <div class="service-intro-box">
                    <h3>We Are Architects of Digital Experiences.</h3>
                    <p>Our agile development process transforms your vision into robust, scalable, and beautiful software that users love and businesses rely on. We don't just write code; we build solutions.</p>
                </div>
                `,
            },
            right: {
                title: "Our Development Craft",
                content: `
                    <div class="feature-grid two-cols">
                        <div class="feature-card">
                            <div class="feature-icon icon-custom-apps"></div>
                            <h4>Bespoke Software Engineering</h4>
                            <p>Building powerful, tailor-made enterprise systems, mobile apps, and web platforms from the ground up.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon icon-uiux"></div>
                            <h4>Human-Centered UI/UX</h4>
                            <p>Crafting intuitive and beautiful interfaces that drive user engagement and simplify complex workflows.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon icon-cloud"></div>
                            <h4>Cloud-Native Architecture</h4>
                            <p>Leveraging microservices and serverless to build resilient and cost-effective cloud applications.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon icon-qa"></div>
                            <h4>DevSecOps & QA</h4>
                            <p>Integrating security and quality into every step of the development lifecycle for reliable deployments.</p>
                        </div>
                    </div>
                `,
            }
        },
         // Spread 6: AI-Powered Solutions - REVISED
        {
            left: {
                title: "AI-Powered Solutions",
                content: `
                    <div class="service-intro-box">
                        <h3>Build a More Intelligent Enterprise.</h3>
                        <p>We harness AI to create systems that learn, adapt, and automate complex decisions, moving beyond simple task automation to create real business intelligence and competitive advantage.</p>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1620712943543-2858200f745a'
            },
            right: {
                title: "Our AI Expertise",
                content: `
                    <div class="feature-grid two-cols futuristic-grid">
                        <div class="feature-card">
                            <div class="feature-icon icon-convo-ai"></div>
                            <h4>Conversational AI</h4>
                            <p>Enterprise virtual assistants and chatbots to enhance customer and employee engagement.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon icon-agentic-ai"></div>
                            <h4>Agentic AI Systems</h4>
                            <p>Autonomous AI agents that analyze, sort, and interpret data for faster business decisions.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon icon-predictive"></div>
                            <h4>Predictive Analytics</h4>
                            <p>Harness machine learning to forecast trends, identify risks, and uncover new opportunities.</p>
                        </div>
                        <div class="feature-card product-highlight">
                            <div class="feature-icon icon-talkk"></div>
                            <h4>Talkk.ai</h4>
                            <p>Our proprietary DIY Conversational AI Platform for building powerful custom agents.</p>
                        </div>
                    </div>
                `,
                background: 'https://images.unsplash.com/photo-1620712943543-2858200f745a'
            }
        },
        
        // Spread 7: Map (Sandton, Johannesburg) + Footer/Contact
        {
            left: {
                title: "Find Us",
                content: `
                    <div class="contact-map-box">
                        <div class="map-container">
                            <iframe class="map-frame" src="https://www.google.com/maps?q=Sandton,%20Johannesburg&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
                        </div>
                        <p class="address">Sandton, Johannesburg, South Africa</p>
                    </div>
                `,
             
            },
            right: {
                title: "Let’s Build the Future Together",
                content: `
                    <div class="footer-box">
                        <p>Got an idea, a challenge, or a vision for the future? Our team is ready to collaborate and create something extraordinary.</p>
                        <div class="contact-info">
                             <p><b>📧 Email:</b> <a href="mailto:saurabh@aiteq.space">saurabh@aiteq.space</a></p>
                             <p><b>📞 Phone:</b> <a href="tel:+27839828831">+27 839 828 831</a></p>
                        </div>
                        <nav class="footer-links">
                            <ul>
                                <li><a href="#" data-link="home">Home</a></li>
                                <li><a href="#" data-link="about">About</a></li>
                                <li><a href="#" data-link="services">Services</a></li>
                                <li><a href="#" data-link="solutions">Solutions</a></li>
                            </ul>
                        </nav>
                    </div>
                `,
                
            }
        }
    ];

    let currentSpreadIndex = 0; // Index of the currently visible page pair (0-indexed)
    let isFlipping = false;
    const totalSpreads = pageContent.length;

    // --- Cursor Animation ---
    document.addEventListener('mousemove', (e) => {
        animatedCursor.style.left = e.clientX + 'px';
        animatedCursor.style.top = e.clientY + 'px';
    });

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a')) {
            animatedCursor.classList.add('hovered');
            animatedCursor.style.backgroundColor = 'rgba(255, 165, 0, 0.7)';
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('a')) {
            animatedCursor.classList.remove('hovered');
            animatedCursor.style.backgroundColor = 'rgba(106, 13, 173, 0.6)';
        }
    });

    // --- Typing Effect Function ---
    function typeEffect(element, text, delay = 100, pause = 2000) {
        if (!element) return;
        let i = 0;
        let isDeleting = false;

        function type() {
            if (!isDeleting && i <= text.length) {
                element.innerHTML = text.substring(0, i) + '<span class="typing-cursor"></span>';
                i++;
                setTimeout(type, delay);
            } else if (isDeleting && i >= 0) {
                element.innerHTML = text.substring(0, i) + '<span class="typing-cursor"></span>';
                i--;
                setTimeout(type, delay / 2);
            } else {
                if (!isDeleting) {
                    isDeleting = true;
                    setTimeout(type, pause);
                } else {
                    isDeleting = false;
                    setTimeout(type, delay);
                }
            }
        }
        type();
    }

    // --- Inject Content into Pages ---
    function injectContent(pageElement, pageData, isLeftPage, spreadIndex) {
        const titleTagName = (spreadIndex === 0 && isLeftPage) ? 'h1' : 'h2';
        const titleId = isLeftPage ? `left-page-title-${spreadIndex}` : `right-page-title-${spreadIndex}`;
        const pageNumber = spreadIndex * 2 + (isLeftPage ? 1 : 2);
        
        const pageNumberHtml = spreadIndex > 0 ? `<div class="page-number ${isLeftPage ? 'page-number-left' : 'page-number-right'}">${pageNumber}</div>` : '';

        // Add a class to the cover pages for specific styling
        if (spreadIndex === 0) {
            pageElement.classList.add('cover-page');
        }

        // Only show hamburger menu on inner pages, not the cover
        const menuHtml = (isLeftPage && spreadIndex > 0) ? `
            <div class="hamburger-menu">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <nav class="side-menu">
                <ul>
                    <li><a href="#" data-link="home"><span class="menu-icon icon-home"></span>Home</a></li>
                    <li><a href="#" data-link="about"><span class="menu-icon icon-about"></span>About</a></li>
                    <li><a href="#" data-link="services"><span class="menu-icon icon-services"></span>Services</a></li>
                    <li><a href="#" data-link="solutions"><span class="menu-icon icon-solutions"></span>Solutions</a></li>
                    <li><a href="#" data-link="contact"><span class="menu-icon icon-contact"></span>Contact</a></li>
                </ul>
            </nav>
        ` : "";

        // Add social media links to left pages (not cover)
        const socialLinksHtml = (isLeftPage && spreadIndex > 0) ? `
            <div class="social-links">
                <a href="#" aria-label="Instagram"><span class="social-icon icon-instagram"></span></a>
                <a href="#" aria-label="Facebook"><span class="social-icon icon-facebook"></span></a>
                <a href="#" aria-label="Twitter"><span class="social-icon icon-twitter"></span></a>
                <a href="#" aria-label="WhatsApp"><span class="social-icon icon-whatsapp"></span></a>
            </div>
        ` : "";

        const titleHtml = `<${titleTagName} id="${titleId}"></${titleTagName}>`;
        const contentHtml = pageData.content;

        pageElement.innerHTML = `
            ${menuHtml}
            <div class="page-content">
                ${pageData.logoFirst ? contentHtml + titleHtml : titleHtml + contentHtml}
            </div>
            ${pageNumberHtml}
            ${socialLinksHtml}
        `;

        if (pageData.background) {
            pageElement.style.backgroundImage = `url('${pageData.background}')`;
            pageElement.style.backgroundSize = 'cover';
            pageElement.style.backgroundPosition = 'center';
            pageElement.style.backgroundBlendMode = 'overlay';
            pageElement.style.backgroundColor = 'rgba(255,255,255,0.75)';
        }

        const titleElement = pageElement.querySelector(titleTagName);
        if (titleElement) {
            if (spreadIndex === 0) {
                typeEffect(titleElement, pageData.title);
            } else {
                titleElement.textContent = pageData.title || '';
            }
        }
    }

    // --- Initialize All Pages ---
    const allLeftPages = [];
    const allRightPages = [];

    for (let i = 0; i < totalSpreads; i++) {
        const leftPage = document.createElement('div');
        leftPage.classList.add('page', 'page-left');
        leftPage.dataset.spreadIndex = i;
        leftPage.dataset.pageType = 'left';
        bookContainer.appendChild(leftPage);
        allLeftPages.push(leftPage);

        const rightPage = document.createElement('div');
        rightPage.classList.add('page', 'page-right');
        rightPage.dataset.spreadIndex = i;
        rightPage.dataset.pageType = 'right';
        bookContainer.appendChild(rightPage);
        allRightPages.push(rightPage);

        injectContent(leftPage, pageContent[i].left, true, i);
        injectContent(rightPage, pageContent[i].right, false, i);
    }

    // --- Update Visible Pages ---
    function updateVisiblePages() {
        bookContainer.querySelectorAll('.page').forEach(page => page.classList.remove('active'));

        allLeftPages[currentSpreadIndex].classList.add('active');
        allRightPages[currentSpreadIndex].classList.add('active');

        allLeftPages[currentSpreadIndex].style.transform = 'rotateY(0deg)';
        allRightPages[currentSpreadIndex].style.transform = 'rotateY(0deg)';

        document.querySelectorAll('a[data-link]').forEach(link => {
            link.removeEventListener('click', handleQuickLinkClick);
            link.addEventListener('click', handleQuickLinkClick);
        });
    }

    // --- Link Click Handler ---
    function handleQuickLinkClick(e) {
        e.preventDefault();
        e.stopPropagation();
        const linkData = e.target.closest('a[data-link]').dataset.link;
        
        const linkToSpreadIndex = {
            home: 0,
            about: 1,
            services: 2,
            solutions: 6,
            contact: 7,
        };

        const target = linkToSpreadIndex[linkData];
        if (typeof target === 'number') {
            goToSpread(target);
            const openMenuPage = document.querySelector('.page-left.menu-open');
            if (openMenuPage) {
                openMenuPage.classList.remove('menu-open');
            }
        }
    }

    // --- Direct Navigation with Single Flip ---
    function goToSpread(targetSpreadIndex) {
        if (targetSpreadIndex === currentSpreadIndex || isFlipping) return;

        isFlipping = true;
        const direction = targetSpreadIndex > currentSpreadIndex ? 'next' : 'prev';
        const pageToAnimate = direction === 'next' ? allRightPages[currentSpreadIndex] : allLeftPages[currentSpreadIndex];
        const animationClass = direction === 'next' ? 'flipping-forward' : 'flipping-backward';

        // Activate target page behind the flipping page for a seamless transition
        if (targetSpreadIndex >= 0 && targetSpreadIndex < totalSpreads) {
            allLeftPages[targetSpreadIndex].classList.add('active');
            allRightPages[targetSpreadIndex].classList.add('active');
        }

        pageToAnimate.classList.add(animationClass);
        pageToAnimate.style.zIndex = 100;

        setTimeout(() => {
            currentSpreadIndex = targetSpreadIndex;
            updateVisiblePages();
            
            pageToAnimate.classList.remove(animationClass);
            pageToAnimate.style.zIndex = '';
            
            isFlipping = false;
        }, 800); // Match animation duration
    }

    function navigatePages(direction) {
        let newSpreadIndex = currentSpreadIndex;
        if (direction === 'next' && currentSpreadIndex < totalSpreads - 1) {
            newSpreadIndex++;
        } else if (direction === 'prev' && currentSpreadIndex > 0) {
            newSpreadIndex--;
        } else {
            return;
        }
        goToSpread(newSpreadIndex);
    }

    // --- Click Listeners for Page Navigation ---
    bookContainer.addEventListener('click', (e) => {
        if (isFlipping) return;

        if (e.target.closest('a, .hamburger-menu, .side-menu')) {
            return;
        }

        const rect = bookContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;

        if (clickX < rect.width / 2) {
            navigatePages('prev');
        } else {
            navigatePages('next');
        }
    });

    // --- Hamburger Menu Toggle ---
    bookContainer.addEventListener('click', (e) => {
        const hamburger = e.target.closest('.hamburger-menu');
        if (hamburger) {
            const page = hamburger.closest('.page-left');
            page.classList.toggle('menu-open');
            e.stopPropagation();
        }
    });

    // Initial setup
    updateVisiblePages();

    // --- Cover Page Spotlight Effect ---
    bookContainer.addEventListener('mousemove', (e) => {
        const coverPages = document.querySelectorAll('.page.active.cover-page');
        coverPages.forEach(page => {
            const rect = page.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            page.style.setProperty('--cursor-x', `${x}px`);
            page.style.setProperty('--cursor-y', `${y}px`);
        });
    });
});