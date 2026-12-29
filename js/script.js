

document.addEventListener("DOMContentLoaded", function () {

    const heroContent = document.querySelector(".hero-content");

    if (heroContent) {
        heroContent.classList.add("show");
    }


    const themeButtons = document.querySelectorAll(".theme-toggle");

    function updateThemeButton() {
        const isDark = document.body.classList.contains("dark-mode");

        themeButtons.forEach(function (button) {
            button.textContent = isDark
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";
                // ===== 6. Back To Top Button =====

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}
        });
    }

    const savedTheme = localStorage.getItem("gazaHopeTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateThemeButton();

    themeButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            document.body.classList.toggle("dark-mode");

            const currentTheme =
                document.body.classList.contains("dark-mode")
                    ? "dark"
                    : "light";

            localStorage.setItem("gazaHopeTheme", currentTheme);

            updateThemeButton();
        });
    });

    const searchInput = document.getElementById("campaignSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const campaignCards = document.querySelectorAll(".campaign-card");
    const noCampaigns = document.getElementById("noCampaigns");

    if (searchInput && campaignCards.length > 0) {

        let currentFilter = "all";

        function filterCampaigns() {

            const searchText = searchInput.value.toLowerCase().trim();
            let visibleCount = 0;

            campaignCards.forEach(function (card) {

                const category = card.dataset.category;
                const cardText = card.textContent.toLowerCase();

                const matchesSearch = cardText.includes(searchText);

                const matchesFilter =
                    currentFilter === "all" ||
                    category === currentFilter;

                if (matchesSearch && matchesFilter) {
                    card.classList.remove("hidden");
                    visibleCount++;
                } else {
                    card.classList.add("hidden");
                }
            });

            if (noCampaigns) {
                noCampaigns.style.display =
                    visibleCount === 0 ? "block" : "none";
            }
        }

        searchInput.addEventListener("input", filterCampaigns);

        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                currentFilter = button.dataset.filter;

                filterButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                filterCampaigns();
            });
        });
    }

    const donationForm = document.getElementById("donationForm");

    if (donationForm) {

        donationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullName = document.getElementById("fullName").value;
            const campaign = document.getElementById("campaign").value;
            const amount = document.getElementById("amount").value;
            const formMessage = document.getElementById("formMessage");

            formMessage.textContent =
                "Thank you, " + fullName +
                "! Your demo submission for " + campaign +
                " has been completed. Amount: " + amount + ".";

            donationForm.reset();
        });
    }

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });
        });
    }

});
  

