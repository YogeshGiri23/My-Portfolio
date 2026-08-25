/* =========================================================
   YOGESH GIRI — FUTURISTIC PORTFOLIO INTERACTIONS
   ========================================================= */

const FORM_ENDPOINT = "https://formspree.io/f/xppagygp";

document.addEventListener("DOMContentLoaded", () => {

    initializeLoader();

    initializeTyping();
    initializeTerminal();
    initializeNavbar();
    initializeMobileMenu();
    initializeTheme();
    initializeSettingsPanel();
    initializeScrollReveal();
    initializeParticles();
    initializeCursor();
    initializeScrollProgress();
    initializeProjectFilter();
    initializeBackToTop();
    initializeCurrentYear();
    initializeContactForm();
    initializeActiveNavigation();
    initializeCardTilt();
    initializeMagneticElements();
    initializeSpotlightCards();
    initializeInteractiveButtons();
    initializeSocialLinks();
    initializeExternalLinks();
    initializePerformanceHelpers();

});


/* =========================================================
   GLOBAL HELPERS
   ========================================================= */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    Array.from(parent.querySelectorAll(selector));


function prefersReducedMotion() {

    return window.matchMedia &&
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

}


function safeStorageGet(key, fallback = null) {

    try {

        return localStorage.getItem(key) || fallback;

    } catch (error) {

        return fallback;

    }

}


function safeStorageSet(key, value) {

    try {

        localStorage.setItem(key, value);

    } catch (error) {

        // Storage may be unavailable in private browsing.

    }

}


function debounce(callback, delay = 150) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            callback(...args);

        }, delay);

    };

}


function throttle(callback, delay = 100) {

    let waiting = false;

    return (...args) => {

        if (waiting) return;

        callback(...args);

        waiting = true;

        setTimeout(() => {

            waiting = false;

        }, delay);

    };

}


/* =========================================================
   LOADER
   ========================================================= */

function initializeLoader() {

    const loader = $("#pageLoader");

    if (!loader) return;

    const hideLoader = () => {

        setTimeout(() => {

            loader.classList.add("hidden");

            setTimeout(() => {

                loader.remove();

            }, 900);

        }, 500);

    };

    if (document.readyState === "complete") {

        hideLoader();

    } else {

        window.addEventListener(
            "load",
            hideLoader,
            {
                once: true
            }
        );

    }

}


/* =========================================================
   HERO TYPING
   ========================================================= */

function initializeTyping() {

    const element = $("#typingText");

    if (!element) return;

    const phrases = [

        "B.Tech Computer Science Student",

        "Software Development Enthusiast",

        "AI & Technology Explorer",

        "Creative Problem Solver",

        "Future Software Engineer",

        "Technology Learner",

        "Building Digital Experiences"

    ];

    if (prefersReducedMotion()) {

        element.textContent = phrases[0];

        return;

    }

    let phraseIndex = 0;

    let charIndex = 0;

    let deleting = false;

    const tick = () => {

        const phrase = phrases[phraseIndex];

        if (!deleting) {

            charIndex++;

            element.textContent =
                phrase.slice(
                    0,
                    charIndex
                );

            if (charIndex >= phrase.length) {

                deleting = true;

                setTimeout(
                    tick,
                    1600
                );

                return;

            }

        } else {

            charIndex--;

            element.textContent =
                phrase.slice(
                    0,
                    charIndex
                );

            if (charIndex <= 0) {

                charIndex = 0;

                deleting = false;

                phraseIndex =
                    (phraseIndex + 1) %
                    phrases.length;

            }

        }

        setTimeout(
            tick,
            deleting ? 30 : 58
        );

    };

    tick();

}


/* =========================================================
   TERMINAL
   ========================================================= */

function initializeTerminal() {

    const terminal = $("#terminalText");

    if (!terminal) return;

    const messages = [

        "system.ready()",

        "learning.java()",

        "building.projects()",

        "exploring.technology()",

        "analyzing.data()",

        "solving.problems()",

        "creating.future()",

        "portfolio.online()",

        "developer.mode(active)",

        "innovation.loading()"

    ];

    if (prefersReducedMotion()) {

        terminal.textContent =
            messages[0];

        return;

    }

    let index = 0;

    setInterval(() => {

        index =
            (index + 1) %
            messages.length;

        terminal.style.opacity = "0";

        setTimeout(() => {

            terminal.textContent =
                messages[index];

            terminal.style.opacity = "1";

        }, 160);

    }, 2500);

}


/* =========================================================
   NAVBAR
   ========================================================= */

function initializeNavbar() {

    const navbar = $("#navbar");

    if (!navbar) return;

    const updateNavbar = () => {

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );

    };

    updateNavbar();

    window.addEventListener(
        "scroll",
        throttle(
            updateNavbar,
            80
        ),
        {
            passive: true
        }
    );

}


/* =========================================================
   MOBILE MENU
   ========================================================= */

function initializeMobileMenu() {

    const mobileMenu =
        $("#mobileMenu");

    const navigation =
        $("#navigation");

    if (
        !mobileMenu ||
        !navigation
    ) return;

    const closeMenu = () => {

        navigation.classList.remove(
            "open"
        );

        mobileMenu.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "menu-open"
        );

        mobileMenu.setAttribute(
            "aria-expanded",
            "false"
        );

    };

    const openMenu = () => {

        navigation.classList.add(
            "open"
        );

        mobileMenu.classList.add(
            "active"
        );

        document.body.classList.add(
            "menu-open"
        );

        mobileMenu.setAttribute(
            "aria-expanded",
            "true"
        );

    };

    mobileMenu.addEventListener(
        "click",
        () => {

            const isOpen =
                navigation.classList.contains(
                    "open"
                );

            if (isOpen) {

                closeMenu();

            } else {

                openMenu();

            }

        }
    );

    $$(".nav-link", navigation)
        .forEach(link => {

            link.addEventListener(
                "click",
                closeMenu
            );

        });

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key ===
                "Escape"
            ) {

                closeMenu();

            }

        }
    );

    window.addEventListener(
        "resize",
        debounce(
            () => {

                if (
                    window.innerWidth >
                    900
                ) {

                    closeMenu();

                }

            },
            150
        )
    );

}


/* =========================================================
   THEME + FONT
   ========================================================= */

function initializeTheme() {

    const root =
        document.documentElement;

    const themeToggle =
        $("#themeToggle");

    const themeIcon =
        themeToggle?.querySelector(
            ".theme-icon"
        );

    const themeLabel =
        themeToggle?.querySelector(
            ".theme-toggle-label"
        );

    const themeOptions =
        $$("[data-theme-choice]");

    const fontOptions =
        $$("[data-font]");

    const allowedThemes = [

        "light",

        "dark"

    ];

    const allowedFonts = [

        "Inter",

        "Poppins",

        "Roboto",

        "Montserrat",

        "Space Grotesk"

    ];


    function applyTheme(theme) {

        const selectedTheme =
            allowedThemes.includes(
                theme
            )
                ? theme
                : "light";

        root.dataset.theme =
            selectedTheme;

        safeStorageSet(
            "portfolio-theme",
            selectedTheme
        );

        const isDark =
            selectedTheme === "dark";

        if (themeIcon) {

            themeIcon.textContent =
                isDark
                    ? "☾"
                    : "☀";

        }

        if (themeLabel) {

            themeLabel.textContent =
                isDark
                    ? "Light"
                    : "Dark";

        }

        if (themeToggle) {

            themeToggle.setAttribute(
                "aria-label",
                isDark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            );

        }

        themeOptions.forEach(
            option => {

                option.classList.toggle(
                    "active",
                    option.dataset
                        .themeChoice ===
                    selectedTheme
                );

            }
        );

        window.dispatchEvent(

            new CustomEvent(
                "portfolio-theme-change",
                {
                    detail: {
                        theme:
                            selectedTheme
                    }
                }
            )

        );

    }


    function applyFont(font) {

        const selectedFont =
            allowedFonts.includes(
                font
            )
                ? font
                : "Inter";

        root.dataset.font =
            selectedFont;

        safeStorageSet(
            "portfolio-font",
            selectedFont
        );

        fontOptions.forEach(
            option => {

                option.classList.toggle(
                    "active",
                    option.dataset.font ===
                    selectedFont
                );

            }
        );

    }


    const savedTheme =
        safeStorageGet(
            "portfolio-theme",
            "light"
        );

    const savedFont =
        safeStorageGet(
            "portfolio-font",
            "Inter"
        );


    applyTheme(savedTheme);

    applyFont(savedFont);


    themeToggle?.addEventListener(
        "click",
        () => {

            const current =
                root.dataset.theme ||
                "light";

            applyTheme(
                current === "dark"
                    ? "light"
                    : "dark"
            );

        }
    );


    themeOptions.forEach(
        option => {

            option.addEventListener(
                "click",
                () => {

                    applyTheme(
                        option.dataset
                            .themeChoice
                    );

                }
            );

        }
    );


    fontOptions.forEach(
        option => {

            option.addEventListener(
                "click",
                () => {

                    applyFont(
                        option.dataset.font
                    );

                }
            );

        }
    );

}


/* =========================================================
   SETTINGS PANEL
   ========================================================= */

function initializeSettingsPanel() {

    const toggle =
        $("#settingsToggle");

    const panel =
        $("#settingsPanel");

    const close =
        $("#settingsClose");

    if (
        !toggle ||
        !panel
    ) return;


    const openPanel = () => {

        panel.classList.add(
            "open"
        );

        document.body.classList.add(
            "settings-open"
        );

        toggle.setAttribute(
            "aria-expanded",
            "true"
        );

    };


    const closePanel = () => {

        panel.classList.remove(
            "open"
        );

        document.body.classList.remove(
            "settings-open"
        );

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

    };


    toggle.addEventListener(
        "click",
        () => {

            if (
                panel.classList.contains(
                    "open"
                )
            ) {

                closePanel();

            } else {

                openPanel();

            }

        }
    );


    close?.addEventListener(
        "click",
        closePanel
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key ===
                "Escape"
            ) {

                closePanel();

            }

        }
    );

}


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

function initializeScrollReveal() {

    const elements =
        $$(".reveal");

    if (!elements.length) return;

    if (
        !("IntersectionObserver" in window) ||
        prefersReducedMotion()
    ) {

        elements.forEach(
            element =>
                element.classList.add(
                    "visible"
                )
        );

        return;

    }


    const observer =
        new IntersectionObserver(

            entries => {

                entries.forEach(
                    entry => {

                        if (
                            !entry.isIntersecting
                        ) {

                            return;

                        }

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }
                );

            },

            {
                threshold: 0.12,

                rootMargin:
                    "0px 0px -40px 0px"
            }

        );


    elements.forEach(
        element =>
            observer.observe(
                element
            )
    );

}


/* =========================================================
   PARTICLES
   ========================================================= */

function initializeParticles() {

    const canvas =
        $("#particleCanvas");

    if (!canvas) return;

    if (
        prefersReducedMotion()
    ) return;

    const context =
        canvas.getContext("2d");

    if (!context) return;

    let width = 0;

    let height = 0;

    let animationFrame = null;

    const particles = [];

    const particleCount =
        window.innerWidth < 700
            ? 24
            : 50;


    function resize() {

        const ratio =
            Math.min(
                window.devicePixelRatio ||
                    1,
                2
            );

        width =
            window.innerWidth;

        height =
            window.innerHeight;

        canvas.width =
            width * ratio;

        canvas.height =
            height * ratio;

        canvas.style.width =
            `${width}px`;

        canvas.style.height =
            `${height}px`;

        context.setTransform(
            ratio,
            0,
            0,
            ratio,
            0,
            0
        );

    }


    function createParticle() {

        return {

            x:
                Math.random() *
                width,

            y:
                Math.random() *
                height,

            radius:
                Math.random() *
                    1.6 +
                0.4,

            speedX:
                (Math.random() -
                    0.5) *
                0.18,

            speedY:
                (Math.random() -
                    0.5) *
                0.18,

            opacity:
                Math.random() *
                    0.35 +
                0.08

        };

    }


    function resetParticles() {

        particles.length = 0;

        for (
            let index = 0;
            index < particleCount;
            index++
        ) {

            particles.push(
                createParticle()
            );

        }

    }


    function draw() {

        context.clearRect(
            0,
            0,
            width,
            height
        );


        particles.forEach(
            particle => {

                particle.x +=
                    particle.speedX;

                particle.y +=
                    particle.speedY;


                if (
                    particle.x <
                        -10 ||
                    particle.x >
                        width + 10
                ) {

                    particle.x =
                        Math.random() *
                        width;

                }


                if (
                    particle.y <
                        -10 ||
                    particle.y >
                        height + 10
                ) {

                    particle.y =
                        Math.random() *
                        height;

                }


                context.beginPath();

                context.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );


                context.fillStyle =
                    getComputedStyle(
                        document.documentElement
                    )
                        .getPropertyValue(
                            "--accent"
                        )
                        .trim() ||
                    "#087f66";


                context.globalAlpha =
                    particle.opacity;

                context.fill();

            }
        );


        context.globalAlpha = 1;

        animationFrame =
            requestAnimationFrame(
                draw
            );

    }


    resize();

    resetParticles();

    draw();


    window.addEventListener(
        "resize",
        debounce(
            () => {

                resize();

                resetParticles();

            },
            250
        )
    );


    document.addEventListener(
        "visibilitychange",
        () => {

            if (
                document.hidden &&
                animationFrame
            ) {

                cancelAnimationFrame(
                    animationFrame
                );

                animationFrame =
                    null;

            } else if (
                !document.hidden &&
                !animationFrame
            ) {

                draw();

            }

        }
    );

}


/* =========================================================
   CURSOR GLOW
   ========================================================= */

function initializeCursor() {

    const cursorGlow =
        $("#cursorGlow");

    if (!cursorGlow) return;

    if (
        prefersReducedMotion() ||
        window.matchMedia(
            "(pointer: coarse)"
        ).matches
    ) {

        cursorGlow.style.display =
            "none";

        return;

    }


    let targetX = -300;

    let targetY = -300;

    let currentX = targetX;

    let currentY = targetY;


    document.addEventListener(
        "mousemove",
        event => {

            targetX =
                event.clientX;

            targetY =
                event.clientY;

        },
        {
            passive: true
        }
    );


    function animate() {

        currentX +=
            (targetX - currentX) *
            0.12;

        currentY +=
            (targetY - currentY) *
            0.12;

        cursorGlow.style.transform =
            `translate3d(${currentX}px, ${currentY}px, 0)`;


        requestAnimationFrame(
            animate
        );

    }


    animate();


    document.addEventListener(
        "mouseleave",
        () => {

            cursorGlow.style.opacity =
                "0";

        }
    );


    document.addEventListener(
        "mouseenter",
        () => {

            cursorGlow.style.opacity =
                "";

        }
    );

}


/* =========================================================
   SCROLL PROGRESS
   ========================================================= */

function initializeScrollProgress() {

    const progress =
        $("#scrollProgress");

    if (!progress) return;


    const update = () => {

        const documentHeight =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        if (
            documentHeight <= 0
        ) {

            progress.style.width =
                "0%";

            return;

        }


        const percentage =
            (window.scrollY /
                documentHeight) *
            100;


        progress.style.width =
            `${Math.min(
                100,
                Math.max(
                    0,
                    percentage
                )
            )}%`;

    };


    update();


    window.addEventListener(
        "scroll",
        throttle(
            update,
            30
        ),
        {
            passive: true
        }
    );


    window.addEventListener(
        "resize",
        debounce(
            update,
            150
        )
    );

}


/* =========================================================
   PROJECT FILTER
   ========================================================= */

function initializeProjectFilter() {

    const filters =
        $$("[data-filter]");

    const cards =
        $$(".project-card");

    if (
        !filters.length ||
        !cards.length
    ) {

        return;

    }


    filters.forEach(
        filter => {

            filter.addEventListener(
                "click",
                () => {

                    const selected =
                        filter.dataset.filter;


                    filters.forEach(
                        item => {

                            item.classList.toggle(
                                "active",
                                item ===
                                    filter
                            );

                        }
                    );


                    cards.forEach(
                        card => {

                            const category =
                                card.dataset.category ||
                                "";


                            const shouldShow =
                                selected === "all" ||
                                category
                                    .toLowerCase()
                                    .includes(
                                        selected.toLowerCase()
                                    );


                            card.classList.toggle(
                                "hidden",
                                !shouldShow
                            );


                            if (
                                shouldShow
                            ) {

                                card.classList.remove(
                                    "filter-hidden"
                                );


                                requestAnimationFrame(
                                    () => {

                                        card.classList.add(
                                            "filter-visible"
                                        );

                                    }
                                );

                            } else {

                                card.classList.remove(
                                    "filter-visible"
                                );

                            }

                        }
                    );


                    showPortfolioToast(

                        selected === "all"

                            ? "Showing all projects"

                            : `Showing ${selected} projects`

                    );

                }
            );

        }
    );

}


/* =========================================================
   BACK TO TOP
   ========================================================= */

function initializeBackToTop() {

    const button =
        $("#backToTop");

    if (!button) return;


    const update = () => {

        button.classList.toggle(
            "visible",
            window.scrollY > 600
        );

    };


    window.addEventListener(
        "scroll",
        throttle(
            update,
            100
        ),
        {
            passive: true
        }
    );


    update();


    button.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior:
                    prefersReducedMotion()
                        ? "auto"
                        : "smooth"

            });

        }
    );

}


/* =========================================================
   CURRENT YEAR
   ========================================================= */

function initializeCurrentYear() {

    const year =
        $("#year");

    if (!year) return;

    year.textContent =
        new Date().getFullYear();

}


/* =========================================================
   CONTACT FORM
   ========================================================= */

function initializeContactForm() {

    const form =
        $("#contactForm");

    if (!form) return;

    const submitButton =
        $("#submitButton", form);

    const status =
        $("#formStatus", form);

    const originalButtonHTML =
        submitButton?.innerHTML ||
        "Send Message";


    form.setAttribute(
        "action",
        FORM_ENDPOINT
    );

    form.setAttribute(
        "method",
        "POST"
    );


    form.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            if (
                submitButton?.disabled
            ) {

                return;

            }


            const formData =
                new FormData(form);


            const name =
                String(
                    formData.get("name") ||
                    ""
                ).trim();


            const email =
                String(
                    formData.get("email") ||
                    ""
                ).trim();


            const message =
                String(
                    formData.get("message") ||
                    ""
                ).trim();


            if (
                !name ||
                !email ||
                !message
            ) {

                setFormStatus(
                    "Please complete all required fields.",
                    "error"
                );

                return;

            }


            if (
                !isValidEmail(email)
            ) {

                setFormStatus(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            if (submitButton) {

                submitButton.disabled =
                    true;

                submitButton.innerHTML =
                    `<span class="button-spinner"></span>
                     Sending...`;

            }


            setFormStatus(
                "Sending your message...",
                "loading"
            );


            try {

                const response =
                    await fetch(
                        FORM_ENDPOINT,
                        {

                            method:
                                "POST",

                            body:
                                formData,

                            headers: {

                                Accept:
                                    "application/json"

                            }

                        }
                    );


                if (!response.ok) {

                    throw new Error(
                        "Form submission failed."
                    );

                }


                form.reset();


                setFormStatus(
                    "Message sent successfully. Thank you!",
                    "success"
                );


                showPortfolioToast(
                    "Message sent successfully ✓"
                );


            } catch (error) {

                setFormStatus(
                    "Something went wrong. Please try again.",
                    "error"
                );


                showPortfolioToast(
                    "Unable to send message"
                );


            } finally {

                if (submitButton) {

                    submitButton.disabled =
                        false;

                    submitButton.innerHTML =
                        originalButtonHTML;

                }

            }

        }
    );


    function setFormStatus(
        message,
        type
    ) {

        if (!status) return;

        status.textContent =
            message;

        status.className =
            `form-status ${type}`;

    }

}


function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

function initializeActiveNavigation() {

    const sections =
        $$("section[id]");

    const links =
        $$(".nav-link");

    if (
        !sections.length ||
        !links.length
    ) {

        return;

    }


    const updateActiveLink =
        throttle(
            () => {

                const scrollPosition =
                    window.scrollY +
                    140;

                let currentId =
                    "";


                sections.forEach(
                    section => {

                        if (
                            section.offsetTop <=
                            scrollPosition
                        ) {

                            currentId =
                                section.id;

                        }

                    }
                );


                links.forEach(
                    link => {

                        const target =
                            link.getAttribute(
                                "href"
                            );


                        link.classList.toggle(
                            "active",
                            target ===
                                `#${currentId}`
                        );

                    }
                );

            },
            80
        );


    window.addEventListener(
        "scroll",
        updateActiveLink,
        {
            passive: true
        }
    );


    updateActiveLink();

}
/* =========================================================
   CARD TILT
   ========================================================= */

function initializeCardTilt() {

    if (
        prefersReducedMotion() ||
        window.matchMedia(
            "(pointer: coarse)"
        ).matches
    ) {

        return;

    }

    const cards =
        $$(
            ".tilt-card, .project-card, .achievement-card"
        );


    cards.forEach(card => {

        let rect;


        card.addEventListener(
            "pointerenter",
            () => {

                rect =
                    card.getBoundingClientRect();

                card.style.transition =
                    "transform .15s ease";

            }
        );


        card.addEventListener(
            "pointermove",
            event => {

                if (!rect) return;


                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;


                const rotateY =
                    ((x - centerX) /
                        centerX) *
                    3.5;


                const rotateX =
                    ((centerY - y) /
                        centerY) *
                    3.5;


                card.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-4px)`;

            }
        );


        card.addEventListener(
            "pointerleave",
            () => {

                card.style.transition =
                    "transform .45s cubic-bezier(.22,1,.36,1)";

                card.style.transform = "";

                rect = null;

            }
        );

    });

}


/* =========================================================
   MAGNETIC ELEMENTS
   ========================================================= */

function initializeMagneticElements() {

    if (
        prefersReducedMotion() ||
        window.matchMedia(
            "(pointer: coarse)"
        ).matches
    ) {

        return;

    }


    const elements =
        $$(
            ".button, .nav-github, .social-link, " +
            ".theme-toggle, .settings-toggle, " +
            ".back-to-top"
        );


    elements.forEach(element => {

        element.addEventListener(
            "pointermove",
            event => {

                const rect =
                    element.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;


                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                const strength = 0.12;


                element.style.transform =
                    `translate(
                        ${x * strength}px,
                        ${y * strength}px
                    )`;

            }
        );


        element.addEventListener(
            "pointerleave",
            () => {

                element.style.transform = "";

            }
        );

    });

}


/* =========================================================
   SPOTLIGHT CARDS
   ========================================================= */

function initializeSpotlightCards() {

    if (
        window.matchMedia(
            "(pointer: coarse)"
        ).matches
    ) {

        return;

    }


    const cards =
        $$(
            ".project-card, " +
            ".achievement-card, " +
            ".skill-card, " +
            ".education-card, " +
            ".contact-item"
        );


    cards.forEach(card => {

        card.addEventListener(
            "pointermove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                card.style.setProperty(
                    "--mouse-x",
                    `${x}px`
                );


                card.style.setProperty(
                    "--mouse-y",
                    `${y}px`
                );

            }
        );

    });

}


/* =========================================================
   COMMAND PALETTE
   ========================================================= */

function initializeCommandPalette() {

    const palette =
        $("#commandPalette");

    if (!palette) return;


    const input =
        $("#commandSearch", palette);


    const results =
        $("#commandResults", palette);


    const closeButton =
        $("#commandClose", palette);


    const openButtons =
        $$("[data-command-open]");


    const items =
        $$("[data-command]", palette);


    let selectedIndex = 0;


    function openPalette() {

        palette.classList.add(
            "open"
        );


        document.body.classList.add(
            "command-open"
        );


        palette.setAttribute(
            "aria-hidden",
            "false"
        );


        setTimeout(() => {

            input?.focus();

        }, 50);


        renderResults("");

    }


    function closePalette() {

        palette.classList.remove(
            "open"
        );


        document.body.classList.remove(
            "command-open"
        );


        palette.setAttribute(
            "aria-hidden",
            "true"
        );

    }


    function renderResults(query) {

        const normalized =
            query
                .trim()
                .toLowerCase();


        const matching =
            items.filter(item => {

                const text =
                    item.textContent
                        .trim()
                        .toLowerCase();


                return (
                    !normalized ||
                    text.includes(
                        normalized
                    )
                );

            });


        selectedIndex = 0;


        items.forEach(item => {

            item.classList.add(
                "command-hidden"
            );

        });


        matching.forEach(item => {

            item.classList.remove(
                "command-hidden"
            );

        });


        if (results) {

            results.classList.toggle(
                "empty",
                matching.length === 0
            );

        }


        updateSelected(matching);

    }


    function updateSelected(
        matching = items.filter(
            item =>
                !item.classList.contains(
                    "command-hidden"
                )
        )
    ) {

        matching.forEach(
            item =>
                item.classList.remove(
                    "selected"
                )
        );


        const selected =
            matching[selectedIndex];


        if (!selected) return;


        selected.classList.add(
            "selected"
        );

    }


    input?.addEventListener(
        "input",
        event => {

            renderResults(
                event.target.value
            );

        }
    );


    items.forEach(item => {

        item.addEventListener(
            "click",
            () => {

                const action =
                    item.dataset.command;


                executeCommand(action);


                closePalette();

            }
        );

    });


    openButtons.forEach(button => {

        button.addEventListener(
            "click",
            openPalette
        );

    });


    closeButton?.addEventListener(
        "click",
        closePalette
    );


    palette.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                palette
            ) {

                closePalette();

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            const modifier =
                event.ctrlKey ||
                event.metaKey;


            if (
                modifier &&
                event.key.toLowerCase() ===
                "k"
            ) {

                event.preventDefault();


                if (
                    palette.classList.contains(
                        "open"
                    )
                ) {

                    closePalette();

                } else {

                    openPalette();

                }


                return;

            }


            if (
                !palette.classList.contains(
                    "open"
                )
            ) {

                return;

            }


            const visibleItems =
                items.filter(
                    item =>
                        !item.classList.contains(
                            "command-hidden"
                        )
                );


            if (
                event.key ===
                "ArrowDown"
            ) {

                event.preventDefault();


                selectedIndex =
                    (selectedIndex + 1) %
                    Math.max(
                        visibleItems.length,
                        1
                    );


                updateSelected(
                    visibleItems
                );

            }


            if (
                event.key ===
                "ArrowUp"
            ) {

                event.preventDefault();


                selectedIndex =
                    (
                        selectedIndex -
                        1 +
                        visibleItems.length
                    ) %
                    Math.max(
                        visibleItems.length,
                        1
                    );


                updateSelected(
                    visibleItems
                );

            }


            if (
                event.key ===
                "Enter"
            ) {

                event.preventDefault();


                const selected =
                    visibleItems[
                        selectedIndex
                    ];


                if (!selected) return;


                executeCommand(
                    selected.dataset.command
                );


                closePalette();

            }


            if (
                event.key ===
                "Escape"
            ) {

                closePalette();

            }

        }
    );


    function executeCommand(action) {

        if (!action) return;


        if (
            action.startsWith("#")
        ) {

            document
                .querySelector(action)
                ?.scrollIntoView({

                    behavior:
                        prefersReducedMotion()
                            ? "auto"
                            : "smooth"

                });


            return;

        }


        if (
            action.startsWith("http")
        ) {

            window.open(
                action,
                "_blank",
                "noopener,noreferrer"
            );


            return;

        }


        if (
            action.startsWith(
                "mailto:"
            )
        ) {

            window.location.href =
                action;


            return;

        }


        if (
            action.startsWith(
                "tel:"
            )
        ) {

            window.location.href =
                action;

        }

    }

}


/* =========================================================
   INTERACTIVE BUTTONS
   ========================================================= */

function initializeInteractiveButtons() {

    const buttons =
        $$(
            "button, .button, " +
            ".project-link, .social-link"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                button.classList.add(
                    "button-clicked"
                );


                setTimeout(() => {

                    button.classList.remove(
                        "button-clicked"
                    );

                }, 300);

            }
        );

    });


    $$("[data-copy]").forEach(
        element => {

            element.addEventListener(
                "click",
                async () => {

                    const value =
                        element.dataset.copy;


                    if (!value) return;


                    try {

                        await navigator.clipboard.writeText(
                            value
                        );


                        showPortfolioToast(
                            "Copied to clipboard ✓"
                        );


                    } catch (error) {

                        showPortfolioToast(
                            "Copy unavailable"
                        );

                    }

                }
            );

        }
    );

}


/* =========================================================
   SOCIAL LINKS
   ========================================================= */

function initializeSocialLinks() {

    const socialLinks =
        $$(
            'a[href*="linkedin.com"], ' +
            'a[href*="github.com"], ' +
            ''
        );


    socialLinks.forEach(link => {

        link.setAttribute(
            "target",
            "_blank"
        );


        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });

}


/* =========================================================
   EXTERNAL LINKS
   ========================================================= */

function initializeExternalLinks() {

    $$("a[href^='http']").forEach(
        link => {

            const href =
                link.getAttribute(
                    "href"
                );


            if (!href) return;


            if (
                href.includes(
                    window.location.hostname
                )
            ) {

                return;

            }


            link.setAttribute(
                "target",
                "_blank"
            );


            link.setAttribute(
                "rel",
                "noopener noreferrer"
            );

        }
    );

}


/* =========================================================
   TOAST NOTIFICATION
   ========================================================= */

function showPortfolioToast(message) {

    let toast =
        $("#portfolioToast");


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );


        toast.id =
            "portfolioToast";


        toast.className =
            "portfolio-toast";


        document.body.appendChild(
            toast
        );

    }


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toast._hideTimer
    );


    toast._hideTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2800
        );

}


window.showPortfolioToast =
    showPortfolioToast;


/* =========================================================
   PERFORMANCE HELPERS
   ========================================================= */

function initializePerformanceHelpers() {

    if (
        "scrollRestoration" in
        history
    ) {

        history.scrollRestoration =
            "manual";

    }


    const lazyImages =
        $$(
            "img[loading='lazy']"
        );


    if (
        "IntersectionObserver" in
        window &&
        lazyImages.length
    ) {

        const imageObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                !entry.isIntersecting
                            ) {

                                return;

                            }


                            const image =
                                entry.target;


                            if (
                                image.dataset.src
                            ) {

                                image.src =
                                    image.dataset.src;

                            }


                            imageObserver.unobserve(
                                image
                            );

                        }
                    );

                }
            );


        lazyImages.forEach(
            image =>
                imageObserver.observe(
                    image
                )
        );

    }

}


/* =========================================================
   KEYBOARD SHORTCUTS
   ========================================================= */

/* =========================================================
   SMOOTH INTERNAL LINKS
   ========================================================= */

document.addEventListener(
    "click",
    event => {

        const link =
            event.target.closest(
                'a[href^="#"]'
            );


        if (!link) return;


        const href =
            link.getAttribute(
                "href"
            );


        if (
            !href ||
            href === "#" ||
            href.length < 2
        ) {

            return;

        }


        const target =
            document.querySelector(
                href
            );


        if (!target) return;


        event.preventDefault();


        target.scrollIntoView({

            behavior:
                prefersReducedMotion()
                    ? "auto"
                    : "smooth",

            block: "start"

        });


        history.replaceState(
            null,
            "",
            href
        );

    }
);


/* =========================================================
   IMAGE HOVER PARALLAX
   ========================================================= */

function initializeImageParallax() {

    if (
        prefersReducedMotion() ||
        window.matchMedia(
            "(pointer: coarse)"
        ).matches
    ) {

        return;

    }


    const containers =
        $$(".image-parallax");


    containers.forEach(
        container => {

            const image =
                container.querySelector(
                    "img"
                );


            if (!image) return;


            container.addEventListener(
                "pointermove",
                event => {

                    const rect =
                        container.getBoundingClientRect();


                    const x =
                        (
                            event.clientX -
                            rect.left
                        ) /
                        rect.width -
                        0.5;


                    const y =
                        (
                            event.clientY -
                            rect.top
                        ) /
                        rect.height -
                        0.5;


                    image.style.transform =
                        `translate(
                            ${x * 8}px,
                            ${y * 8}px
                        ) scale(1.04)`;

                }
            );


            container.addEventListener(
                "pointerleave",
                () => {

                    image.style.transform =
                        "";

                }
            );

        }
    );

}


/* =========================================================
   STAT COUNTERS
   ========================================================= */

function initializeCounters() {

    const counters =
        $$("[data-counter]");


    if (!counters.length) return;


    if (
        prefersReducedMotion() ||
        !(
            "IntersectionObserver" in
            window
        )
    ) {

        counters.forEach(
            counter => {

                counter.textContent =
                    counter.dataset.counter;

            }
        );


        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            !entry.isIntersecting
                        ) {

                            return;

                        }


                        animateCounter(
                            entry.target
                        );


                        observer.unobserve(
                            entry.target
                        );

                    }
                );

            },
            {
                threshold: 0.6
            }
        );


    counters.forEach(
        counter =>
            observer.observe(
                counter
            )
    );

}


function animateCounter(element) {

    const target =
        Number(
            element.dataset.counter
        );


    if (
        !Number.isFinite(target)
    ) {

        return;

    }


    const duration = 1200;


    const startTime =
        performance.now();


    function update(currentTime) {

        const progress =
            Math.min(
                1,
                (
                    currentTime -
                    startTime
                ) /
                duration
            );


        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        element.textContent =
            Math.round(
                target * eased
            );


        if (
            progress < 1
        ) {

            requestAnimationFrame(
                update
            );

        }

    }


    requestAnimationFrame(
        update
    );

}


initializeImageParallax();

initializeCounters();


/* =========================================================
   SECTION PARALLAX
   ========================================================= */

function initializeSectionParallax() {

    if (
        prefersReducedMotion() ||
        window.matchMedia(
            "(pointer: coarse)"
        ).matches
    ) {

        return;

    }


    const elements =
        $$("[data-parallax]");


    if (!elements.length) return;


    const update =
        throttle(
            () => {

                const scrollY =
                    window.scrollY;


                elements.forEach(
                    element => {

                        const speed =
                            Number(
                                element.dataset
                                    .parallax
                            ) ||
                            0.05;


                        element.style.transform =
                            `translateY(
                                ${scrollY * speed}px
                            )`;

                    }
                );

            },
            30
        );


    window.addEventListener(
        "scroll",
        update,
        {
            passive: true
        }
    );

}


initializeSectionParallax();


/* =========================================================
   CONTACT FIELD INTERACTIONS
   ========================================================= */

function initializeContactFields() {

    const fields =
        $$(
            "#contactForm input, #contactForm textarea"
        );


    fields.forEach(field => {

        field.addEventListener(
            "focus",
            () => {

                field.parentElement
                    ?.classList.add(
                        "field-focused"
                    );

            }
        );


        field.addEventListener(
            "blur",
            () => {

                field.parentElement
                    ?.classList.remove(
                        "field-focused"
                    );

            }
        );


        field.addEventListener(
            "input",
            () => {

                field.classList.toggle(
                    "has-value",
                    field.value
                        .trim()
                        .length > 0
                );

            }
        );

    });

}


initializeContactFields();


/* =========================================================
   PROJECT CARD HOVER SOUNDLESS FEEDBACK
   ========================================================= */

function initializeProjectHover() {

    const projects =
        $$(".project-card");


    projects.forEach(
        project => {

            project.addEventListener(
                "mouseenter",
                () => {

                    project.classList.add(
                        "project-active"
                    );

                }
            );


            project.addEventListener(
                "mouseleave",
                () => {

                    project.classList.remove(
                        "project-active"
                    );

                }
            );

        }
    );

}


initializeProjectHover();


/* =========================================================
   NAVIGATION HIGHLIGHT
   ========================================================= */

function initializeNavHoverLine() {

    const navigation =
        $("#navigation");


    if (!navigation) return;


    const indicator =
        document.createElement(
            "span"
        );


    indicator.className =
        "nav-hover-indicator";


    navigation.appendChild(
        indicator
    );


    const moveIndicator =
        link => {

            if (
                window.innerWidth <=
                900
            ) {

                indicator.style.opacity =
                    "0";

                return;

            }


            const rect =
                link.getBoundingClientRect();


            const parentRect =
                navigation.getBoundingClientRect();


            indicator.style.width =
                `${rect.width}px`;


            indicator.style.transform =
                `translateX(
                    ${
                        rect.left -
                        parentRect.left
                    }px
                )`;


            indicator.style.opacity =
                "1";

        };


    $$(".nav-link", navigation)
        .forEach(link => {

            link.addEventListener(
                "mouseenter",
                () => {

                    moveIndicator(
                        link
                    );

                }
            );

        });


    navigation.addEventListener(
        "mouseleave",
        () => {

            indicator.style.opacity =
                "0";

        }
    );

}


initializeNavHoverLine();


/* =========================================================
   INTERACTIVE SOCIAL CARD
   ========================================================= */

function initializeSocialCardInteraction() {

    const cards =
        $$(".social-card");


    if (
        prefersReducedMotion() ||
        window.matchMedia(
            "(pointer: coarse)"
        ).matches
    ) {

        return;

    }


    cards.forEach(card => {

        card.addEventListener(
            "pointermove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                card.style.setProperty(
                    "--spot-x",
                    `${x}px`
                );


                card.style.setProperty(
                    "--spot-y",
                    `${y}px`
                );

            }
        );

    });

}


initializeSocialCardInteraction();


/* =========================================================
   COPY EMAIL / PHONE
   ========================================================= */

function initializeContactCopy() {

    const copyTargets =
        $$("[data-copy-value]");


    copyTargets.forEach(
        target => {

            target.addEventListener(
                "click",
                async event => {

                    event.preventDefault();


                    const value =
                        target.dataset
                            .copyValue;


                    if (!value) return;


                    try {

                        await navigator.clipboard.writeText(
                            value
                        );


                        showPortfolioToast(
                            "Copied ✓"
                        );


                    } catch (error) {

                        showPortfolioToast(
                            "Could not copy"
                        );

                    }

                }
            );

        }
    );

}


initializeContactCopy();


/* =========================================================
   VISIBILITY STATE
   ========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        document.documentElement
            .classList.toggle(
                "page-hidden",
                document.hidden
            );

    }
);


/* =========================================================
   CONSOLE
   ========================================================= */

console.log(
    "%cMONU",
    "color:#087f66;font-size:26px;font-weight:800;"
);


console.log(
    "%cCOMPUTER SCIENCE • SOFTWARE • AI • TECHNOLOGY",
    "color:#687572;font-size:13px;font-weight:600;"
);


console.log(
    "%cPortfolio systems online.",
    "color:#087f66;font-size:12px;"
);


/* =========================================================
   FINAL INITIALIZATION
   ========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-ready"
        );


        showPortfolioToast(
            "Welcome to Yogesh Giri's portfolio ✦"
        );

    },
    {
        once: true
    }
);