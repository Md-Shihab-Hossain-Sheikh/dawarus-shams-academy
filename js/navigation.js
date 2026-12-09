
/* ============================================
   DAWARUS SHAMS NOORANIYA MODEL ACADEMY
   Navigation JavaScript v2.0

   Features:
   Desktop Navigation
   Mobile Hamburger Menu
   Responsive Dropdown
   Active Navigation
   Keyboard Accessibility
============================================ */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    initializeMobileMenu();
    initializeDropdownMenus();
    initializeActiveNavigation();
    initializeMenuAccessibility();

    console.log("Navigation JavaScript v2.0 Loaded Successfully.");

});


/* ============================================
   1. SELECT NAVIGATION ELEMENTS
============================================ */

function getNavigationElements() {

    return {
        menuToggle: document.querySelector(
            ".menu-toggle, #menuToggle, .hamburger"
        ),

        navMenu: document.querySelector(
            ".nav-menu, #navMenu, .main-nav"
        )
    };

}


/* ============================================
   2. MOBILE HAMBURGER MENU
============================================ */

function initializeMobileMenu() {

    const { menuToggle, navMenu } = getNavigationElements();

    if (!menuToggle || !navMenu) {
        console.warn("Navigation menu elements not found.");
        return;
    }

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-controls", navMenu.id || "navMenu");

    menuToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen = !navMenu.classList.contains("active");

        if (isOpen) {
            openMobileMenu(navMenu, menuToggle);
        } else {
            closeMobileMenu(navMenu, menuToggle);
        }

    });


    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        const clickedInside =
            navMenu.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInside) {
            closeMobileMenu(navMenu, menuToggle);
        }

    });


    // Close menu after clicking navigation link

    navMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 768) {
                closeMobileMenu(navMenu, menuToggle);
            }

        });

    });


    // Reset menu when screen becomes desktop

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {
            closeMobileMenu(navMenu, menuToggle);
        }

    });

}


/* ============================================
   3. OPEN MOBILE MENU
============================================ */

function openMobileMenu(navMenu, menuToggle) {

    navMenu.classList.add("active");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");

}


/* ============================================
   4. CLOSE MOBILE MENU
============================================ */

function closeMobileMenu(navMenu, menuToggle) {

    navMenu.classList.remove("active");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

}


/* ============================================
   5. DROPDOWN MENUS
============================================ */

function initializeDropdownMenus() {

    const dropdownParents = document.querySelectorAll(
        ".has-dropdown"
    );

    dropdownParents.forEach(function (parent) {

        const trigger = parent.querySelector(
            ":scope > a, :scope > button"
        );

        const dropdown = parent.querySelector(
            ":scope > .dropdown"
        );

        if (!trigger || !dropdown) return;

        trigger.setAttribute("aria-haspopup", "true");
        trigger.setAttribute("aria-expanded", "false");


        trigger.addEventListener("click", function (event) {

            if (window.innerWidth <= 768) {

                event.preventDefault();
                event.stopPropagation();

                const isOpen = parent.classList.toggle("open");

                trigger.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

            }

        });

    });


    // Close dropdown when clicking outside

    document.addEventListener("click", function (event) {

        dropdownParents.forEach(function (parent) {

            if (!parent.contains(event.target)) {

                parent.classList.remove("open");

                const trigger = parent.querySelector(
                    ":scope > a, :scope > button"
                );

                if (trigger) {
                    trigger.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            }

        });

    });

}


/* ============================================
   6. ACTIVE NAVIGATION LINK
============================================ */

function initializeActiveNavigation() {

    const currentPath = window.location.pathname;

    const currentPage =
        currentPath.split("/").pop() || "index";

    const navLinks = document.querySelectorAll(
        ".nav-menu a[href], #navMenu a[href], .main-nav a[href]"
    );

    navLinks.forEach(function (link) {

        const href = link.getAttribute("href");

        if (!href || href.startsWith("#")) return;

        let linkPage = href.split("/").pop().split("?")[0];

        if (!linkPage) {
            linkPage = "index";
        }

        if (linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });

}


/* ============================================
   7. KEYBOARD ACCESSIBILITY
============================================ */

function initializeMenuAccessibility() {

    document.addEventListener("keydown", function (event) {

        if (event.key !== "Escape") return;

        const { menuToggle, navMenu } = getNavigationElements();

        // Close mobile menu

        if (navMenu && menuToggle) {

            closeMobileMenu(navMenu, menuToggle);

        }

        // Close all dropdown menus

        document.querySelectorAll(".has-dropdown.open")
            .forEach(function (parent) {

                parent.classList.remove("open");

                const trigger = parent.querySelector(
                    ":scope > a, :scope > button"
                );

                if (trigger) {
                    trigger.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            });

    });

}
