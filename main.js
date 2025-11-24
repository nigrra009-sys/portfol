// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Language switcher functionality
    const languageSwitcher = document.querySelector('.language-switcher');
    const langButtons = document.querySelectorAll('.lang-btn');
    
    // Set initial language (can be saved in localStorage)
    let currentLang = localStorage.getItem('portfolio-lang') || 'en';
    
    // Update active button
    function updateActiveLang() {
        langButtons.forEach(btn => {
            if (btn.dataset.lang === currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Update content based on language
        updateContent(currentLang);
    }
    
    // Language content
    const translations = {
        en: {
            home: 'Home',
            about: 'About',
            portfolio: 'Portfolio',
            services: 'Services',
            contact: 'Contact',
            greeting: "Hi, I'm",
            profession: 'Graphic & UX/UI Designer',
            heroText: 'Creating beautiful digital experiences through thoughtful design and user-centered solutions.',
            viewWork: 'View My Work',
            contactMe: 'Contact Me',
            scrollDown: 'Scroll Down',
            aboutTitle: 'Crafting Digital Experiences',
            aboutText1: "I'm a passionate Graphic and UX/UI Designer with a keen eye for aesthetics and a strong focus on creating intuitive user experiences. With expertise in both visual design and user-centered design principles, I bring ideas to life through thoughtful and engaging digital solutions.",
            skills: 'Skills',
            tools: 'Tools',
            downloadCV: 'Download CV',
            servicesTitle: 'What I Can Do For You',
            service1: 'UI/UX Design',
            service1Desc: 'Creating intuitive and engaging user interfaces with a focus on user experience and interaction design.',
            service2: 'Graphic Design',
            service2Desc: 'Crafting stunning visual designs that communicate your brand\'s message effectively.',
            service3: 'Responsive Design',
            service3Desc: 'Designing websites and applications that work seamlessly across all devices and screen sizes.',
            service4: 'Branding',
            service4Desc: 'Developing strong brand identities that stand out in the market and connect with your audience.',
            portfolioTitle: 'My Recent Work',
            all: 'All',
            uiUx: 'UI/UX',
            graphic: 'Graphic',
            branding: 'Branding',
            testimonials: 'Testimonials',
            testimonialsTitle: 'What Clients Say',
            testimonial1: '\"Working with Nigora was an absolute pleasure. Her attention to detail and creative approach to design is truly exceptional.\"',
            contact: 'Get In Touch',
            contactTitle: 'Let\'s Work Together',
            email: 'Email',
            phone: 'Phone',
            location: 'Location',
            locationText: 'Dushanbe, Tajikistan',
            name: 'Your Name',
            subject: 'Subject',
            message: 'Your Message',
            sendMessage: 'Send Message',
            quickLinks: 'Quick Links',
            newsletter: 'Newsletter',
            newsletterText: 'Subscribe to get updates about my latest work',
            copyright: '© 2024 Nigora. All Rights Reserved.'
        },
        ru: {
            home: 'Главная',
            about: 'Обо мне',
            portfolio: 'Портфолио',
            services: 'Услуги',
            contact: 'Контакты',
            greeting: 'Привет, я',
            profession: 'Графический и UX/UI Дизайнер',
            heroText: 'Создаю красивые цифровые продукты с акцентом на удобство использования и визуальную эстетику.',
            viewWork: 'Мои работы',
            contactMe: 'Связаться',
            scrollDown: 'Прокрутите вниз',
            aboutTitle: 'Создаю цифровые впечатления',
            aboutText1: 'Я увлеченный графический и UX/UI дизайнер с острым чувством эстетики и сильной ориентацией на создание интуитивно понятного пользовательского опыта. Обладая опытом как в визуальном дизайне, так и в принципах дизайна, ориентированного на пользователя, я воплощаю идеи в жизнь с помощью продуманных и увлекательных цифровых решений.',
            skills: 'Навыки',
            tools: 'Инструменты',
            downloadCV: 'Скачать резюме',
            servicesTitle: 'Что я могу для вас сделать',
            service1: 'UI/UX Дизайн',
            service1Desc: 'Создание интуитивно понятных и привлекательных пользовательских интерфейсов с акцентом на пользовательский опыт и взаимодействие.',
            service2: 'Графический дизайн',
            service2Desc: 'Создание потрясающих визуальных дизайнов, которые эффективно передают послание вашего бренда.',
            service3: 'Адаптивный дизайн',
            service3Desc: 'Проектирование веб-сайтов и приложений, которые безупречно работают на всех устройствах и размерах экрана.',
            service4: 'Брендинг',
            service4Desc: 'Разработка сильных айдентик брендов, которые выделяются на рынке и находят отклик у вашей аудитории.',
            portfolioTitle: 'Мои последние работы',
            all: 'Все',
            uiUx: 'UI/UX',
            graphic: 'Графика',
            branding: 'Брендинг',
            testimonials: 'Отзывы',
            testimonialsTitle: 'Что говорят клиенты',
            testimonial1: '\"Работать с Нигорой было одно удовольствие. Ее внимание к деталям и творческий подход к дизайну действительно исключительны.\"',
            contact: 'Связаться',
            contactTitle: 'Давайте работать вместе',
            email: 'Email',
            phone: 'Телефон',
            location: 'Местоположение',
            locationText: 'Душанбе, Таджикистан',
            name: 'Ваше имя',
            subject: 'Тема',
            message: 'Ваше сообщение',
            sendMessage: 'Отправить сообщение',
            quickLinks: 'Быстрые ссылки',
            newsletter: 'Рассылка',
            newsletterText: 'Подпишитесь, чтобы получать обновления о моих последних работах',
            copyright: '© 2024 Нигора. Все права защищены.'
        },
        tg: {
            home: 'Асосӣ',
            about: 'Дар бораи ман',
            portfolio: 'Портфолио',
            services: 'Хизматрасониҳо',
            contact: 'Тамос',
            greeting: 'Салом, ман',
            profession: 'Дизайнери Графӣ ва UX/UI',
            heroText: 'Эҷоди таҷрибаҳои диҷиталии зебо бо диққати ба тарроҳӣ ва ҳалли муосири муштарӣ.',
            viewWork: 'МЕҲМОН',
            contactMe: 'ТАМОС',
            scrollDown: 'Поёнро бикашед',
            aboutTitle: 'Эҷоди Таҷрибаҳои Диҷиталӣ',
            aboutText1: 'Ман як дизайнери графикии ҳавасманд ва UX/UI бо чашми андешаи баланд ба зебоиҳо ва тамаркузи қавӣ ба рӯйхати эҳсоси корбар ҳастам. Бо ихтисос дар ҳарду принсипҳои тарроҳии визуалӣ ва дизайни маркази корбар, ман идеяҳоро бо роҳҳои ҳалли диҷиталии андешаманд ва ҷалбкунанда ба зиндагӣ меоварам.',
            skills: 'Малакаҳо',
            tools: 'Абзорҳо',
            downloadCV: 'Резюмеро боргирӣ кунед',
            servicesTitle: 'Чӣ хел ман метавонам ба шумо кӯмак кунам',
            service1: 'Тарроҳии UI/UX',
            service1Desc: 'Эҷоди интерфейсҳои корбарии фаҳмо ва ҷалбкунанда бо тамаркуз ба таҷрибаи корбар ва тарроҳии алоқа.',
            service2: 'Тарроҳии Графӣ',
            service2Desc: 'Эҷоди тарроҳиҳои визуалии олиҷанобе, ки паёми бренди шуморо ба таври муассир ироа медиҳанд.',
            service3: 'Тарроҳии Ҷавобгар',
            service3Desc: 'Тарроҳии сомонаҳо ва барномаҳое, ки ба таври бераҳмона дар ҳамаи дастгоҳҳо ва андозаҳои экран кор мекунанд.',
            service4: 'Брендинг',
            service4Desc: 'Таҳияи ҳувияти брендҳои қавӣ, ки дар бозор фарқ мекунанд ва бо аудиторияи шумо алоқа мегиранд.',
            portfolioTitle: 'Охирин Корҳои Ман',
            all: 'Ҳама',
            uiUx: 'UI/UX',
            graphic: 'Графӣ',
            branding: 'Брендинг',
            testimonials: 'Ҳикояҳои муштариён',
            testimonialsTitle: 'Муштариён чӣ мегӯянд',
            testimonial1: '\"Кор кардан бо Нигора як лаззати воқеӣ буд. Диққати ӯ ба ҷузъиёт ва равиши офаринашинохти ӯ ба тарроҳӣ воқеан истисноӣ аст.\"',
            contact: 'Дар тамос шавед',
            contactTitle: 'Биёед якҷоя кор кунем',
            email: 'Почтаи электронӣ',
            phone: 'Телефон',
            location: 'Ҷойгиршавӣ',
            locationText: 'Душанбе, Тоҷикистон',
            name: 'Номи Шумо',
            subject: 'Мавзӯъ',
            message: 'Паёми Шумо',
            sendMessage: 'Фиристодани паём',
            quickLinks: 'Пайвандҳои зуд',
            newsletter: 'Ахборинома',
            newsletterText: 'Обуна шавед, то охирин навгониҳо дар бораи кори манро гиред',
            copyright: '© 2024 Нигора. Ҳамаи ҳуқуқҳо ҳифз шудаанд.'
        }
    };
    
    // Update content based on selected language
    function updateContent(lang) {
        const elements = document.querySelectorAll('[data-lang-key]');
        elements.forEach(element => {
            const key = element.getAttribute('data-lang-key');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
                
                // Handle input placeholders
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.setAttribute('placeholder', translations[lang][key]);
                }
            }
        });
        
        // Update HTML lang attribute
        document.documentElement.setAttribute('lang', lang);
        
        // Save selected language to localStorage
        localStorage.setItem('portfolio-lang', lang);
    }
    
    // Add click event listeners to language buttons
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            currentLang = this.dataset.lang;
            updateActiveLang();
        });
    });
    
    // Initialize with current language
    updateActiveLang();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (document.querySelector('.hamburger').classList.contains('active')) {
                    toggleMobileMenu();
                }
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update URL without page reload
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Toggle body scroll
        document.body.style.overflow = hamburger.classList.contains('active') ? 'hidden' : '';
    }
    
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking on a nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Sticky header on scroll
    const header = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scrolled');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scrolled')) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Show/hide back to top button
        const backToTop = document.querySelector('.back-to-top');
        if (currentScroll > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        
        lastScroll = currentScroll;
    });
    
    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Preloader
    window.addEventListener('load', () => {
        const preloader = document.querySelector('.preloader');
        preloader.classList.add('loaded');
        
        // Remove preloader from DOM after animation
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 1000);
    });
    
    // Custom cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (window.innerWidth > 1024) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.transform = `translate(calc(${e.clientX}px - 15px), calc(${e.clientY}px - 15px))`;
            
            // Add delay to follower
            setTimeout(() => {
                cursorFollower.style.transform = `translate(calc(${e.clientX}px - 4px), calc(${e.clientY}px - 4px))`;
            }, 100);
        });
        
        // Add hover effect on links and buttons
        const hoverElements = ['a', 'button', '.btn', 'input', 'textarea', '.service-card', '.portfolio-item'];
        
        hoverElements.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                element.addEventListener('mouseenter', () => {
                    cursor.classList.add('cursor-hover');
                    cursorFollower.classList.add('cursor-follower-hover');
                });
                
                element.addEventListener('mouseleave', () => {
                    cursor.classList.remove('cursor-hover');
                    cursorFollower.classList.remove('cursor-follower-hover');
                });
            });
        });
    } else {
        // Hide custom cursor on touch devices
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    }
    
    // Portfolio filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formObject);
            
            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            this.reset();
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            // Here you would typically send the email to a server
            console.log('Newsletter subscription:', email);
            
            // Show success message
            alert('Thank you for subscribing to our newsletter!');
            
            // Reset form
            this.reset();
        });
    }
    
    // Add animation to elements when they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial-slide');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial check for elements in viewport
    animateOnScroll();
    
    // Check for elements in viewport on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Initialize smooth scroll for anchor links
    const scroll = new SmoothScroll('a[href*="#"]', {
        speed: 800,
        speedAsDuration: true,
        offset: 80
    });
});

// Simple SmoothScroll implementation for anchor links
class SmoothScroll {
    constructor(selector, options = {}) {
        this.links = document.querySelectorAll(selector);
        this.options = {
            speed: 500,
            speedAsDuration: false,
            easing: 'easeInOutCubic',
            offset: 0,
            ...options
        };
        
        this.init();
    }
    
    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => this.handleClick(e, link));
        });
    }
    
    handleClick(e, link) {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;
        
        const startPosition = window.pageYOffset;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - this.options.offset;
        const distance = targetPosition - startPosition;
        let duration = this.options.speed;
        
        if (this.options.speedAsDuration) {
            duration = this.options.speed;
        } else {
            // Calculate duration based on distance and speed
            duration = Math.min(Math.abs(distance) / 1000 * this.options.speed, this.options.speed * 2);
        }
        
        let start = null;
        
        const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            
            // Easing function
            const easeInOutCubic = t => t < 0.5 
                ? 4 * t * t * t 
                : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
            
            window.scrollTo(0, startPosition + distance * easeInOutCubic(percentage));
            
            if (progress < duration) {
                window.requestAnimationFrame(step);
            } else {
                // Update URL without page reload
                history.pushState(null, null, targetId);
            }
        };
        
        window.requestAnimationFrame(step);
    }
}

// Initialize GSAP animations
function initAnimations() {
    // Hero section animation
    gsap.from('.hero-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.3
    });
    
    gsap.from('.typewriter', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.6
    });
    
    gsap.from('.hero-description', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.9
    });
    
    gsap.from('.cta-buttons', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 1.2
    });
    
    // Animate service cards on scroll
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: index * 0.1
        });
    });
    
    // Animate portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: index * 0.1
        });
    });
}

// Initialize animations when page loads
window.addEventListener('load', () => {
    initAnimations();
});
