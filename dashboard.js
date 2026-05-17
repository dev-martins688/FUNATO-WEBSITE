// ===== USER DATA =====
document.addEventListener("DOMContentLoaded", () => {

    // ===== GET USER =====
    const user = JSON.parse(localStorage.getItem("funato_current_user"));

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    const fullName = `${user.firstName} ${user.lastName}`;
    const initials = (
        user.firstName.charAt(0) +
        user.lastName.charAt(0)
    ).toUpperCase();

    // ===== SIDEBAR =====
    document.getElementById("sidebarName").textContent = fullName;
    document.getElementById("sidebarEmail").textContent = user.email;
    document.getElementById("sidebarMatric").textContent =
        user.matric || "01059";

    document.getElementById("sidebarAvatar").textContent = initials;

    // ===== TOPBAR =====
    document.getElementById("topbarName").textContent = user.firstName;
    document.getElementById("topbarAvtInit").textContent = initials;

    // ===== WELCOME =====
    document.getElementById("welcomeName").textContent =
        user.firstName;

    // ===== PROFILE =====
    document.getElementById("profileFullName").textContent = fullName;
    document.getElementById("profileEmail").textContent = user.email;
    document.getElementById("profileDept").textContent =
        user.department || "Cyber Security";

    document.getElementById("profileMatric").textContent =
        user.matric || "01059";

    document.getElementById("profileLevel").textContent =
        user.level || "100 Level";

    document.getElementById("profileSession").textContent =
        user.currentSession || "2025/2026";

    document.getElementById("profilePhone").textContent =
        user.phone || "Not Provided";

    document.getElementById("profileJoinDate").textContent =
        user.joinDate || "January 2026";

    const sessionDisplay = document.querySelector(".welcome-banner .session");
    if (sessionDisplay) {
        sessionDisplay.textContent = user.currentSession || "2025/2026";
    }

    // ===== PAGE SWITCHING =====
    const navLinks = document.querySelectorAll(".sidebar-nav a[data-page]");
    const pages = document.querySelectorAll(".dash-page");
    const menuBtn = document.querySelector(".menu-toggle");
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.querySelector(".sidebar-overlay");

    navLinks.forEach(link => {

        link.addEventListener("click", (e) => {
            e.preventDefault();

            // remove active
            navLinks.forEach(item => item.classList.remove("active"));

            // add active
            link.classList.add("active");

            // hide all pages
            pages.forEach(page => {
                page.style.display = "none";
            });

            // show target page
            const targetPage = document.getElementById(
                `page-${link.dataset.page}`
            );

            if (targetPage) {
                targetPage.style.display = "block";
            }

            // change title
            const pageTitle = document.getElementById("pageTitle");
            const pageSubtitle = document.getElementById("pageSubtitle");

            pageTitle.textContent = link.textContent.trim();

            switch (link.dataset.page) {

                case "overview":
                    pageSubtitle.textContent = "Your academic summary";
                    break;

                case "profile":
                    pageSubtitle.textContent = "Student information";
                    break;

                case "courses":
                    pageSubtitle.textContent = "Registered courses";
                    break;

                case "results":
                    pageSubtitle.textContent = "Academic performance";
                    break;

                case "fees":
                    pageSubtitle.textContent = "Payments and transactions";
                    break;

                case "documents":
                    pageSubtitle.textContent = "Official student documents";
                    break;

                default:
                    pageSubtitle.textContent = "Dashboard";
            }

            // close mobile sidebar
            sidebar.classList.remove("active");
            overlay.classList.remove("active");

        });

    });

    // ===== MOBILE SIDEBAR =====
    menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("active");
        overlay.classList.toggle("active");
    });

    overlay.addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    });

    // ===== DARK MODE =====
    const darkBtn = document.querySelector(".dark-toggle-btn");

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            darkBtn.textContent = "☀️";
            localStorage.setItem("funato_theme", "dark");
        } else {
            darkBtn.textContent = "🌙";
            localStorage.setItem("funato_theme", "light");
        }

    });

    // ===== LOAD SAVED THEME =====
    const savedTheme = localStorage.getItem("funato_theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        darkBtn.textContent = "☀️";
    }

    // ===== LOGOUT =====
    const logoutBtn = document.querySelector(".btn-logout");

    logoutBtn.addEventListener("click", () => {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            localStorage.removeItem("funato_current_user");

            window.location.href = "login.html";
        }

    });

});
