
/* =====================================
   OMKAR PAWAR - PORTFOLIO JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. LIGHT / DARK THEME
    // =================================

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function updateTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        themeIcon.textContent = theme === "dark" ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        metaTheme.setAttribute(
            "content",
            theme === "dark" ? "#10111b" : "#ffffff"
        );

        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }
    }

    // Light theme is default
    const initialTheme =
        document.documentElement.getAttribute("data-theme") || "light";

    updateTheme(initialTheme);

    themeToggle.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "light" ? "dark" : "light";

        updateTheme(newTheme);

    });


    // =================================
    // 2. MOBILE NAVIGATION
    // =================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-link");

    function closeMenu() {

        navLinks.classList.remove("open");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {
            closeMenu();
        });

    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Close menu with Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // =================================
    // 3. ACTIVE NAVIGATION ON SCROLL
    // =================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "home";

        const scrollPosition = window.scrollY + 150;

        sections.forEach(function (section) {

            if (scrollPosition >= section.offsetTop) {
                currentSection = section.id;
            }

        });

        navItems.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }


    // =================================
    // 4. SCROLL REVEAL ANIMATIONS
    // =================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // =================================
    // 5. BACK TO TOP BUTTON
    // =================================

    const backToTop = document.getElementById("back-to-top");

    function handleScroll() {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

        updateActiveNavigation();

    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =================================
    // 6. AUTOMATIC COPYRIGHT YEAR
    // =================================

    document.getElementById("year").textContent =
        new Date().getFullYear();


    // =================================
    // 7. INITIAL PAGE SETUP
    // =================================

    handleScroll();

    console.log("Omkar Pawar Portfolio Loaded Successfully!");

});
