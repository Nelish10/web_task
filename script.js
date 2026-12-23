
// Login popup

function openLogin() {
    document.getElementById("overlay").style.display = "flex";
}

function closeLogin() {
    document.getElementById("overlay").style.display = "none";
}

// Signup popup

function openSignup() {
    document.getElementById("overlay-signup").style.display = "flex";
}

function closeSignup() {
    document.getElementById("overlay-signup").style.display = "none";
}

// Switch between login and signup

function switchToSignup(event) {
    event.preventDefault();
    closeLogin();
    openSignup();
}

function switchToLogin(event) {
    event.preventDefault();
    closeSignup();
    openLogin();
}

// Destination search

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

const destinationCards = document.querySelectorAll(".destination-card");
const categoryButtons = document.querySelectorAll(".category-btn");

let selectedCategory = "All";

function filterDestinations() {

    const searchValue = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    destinationCards.forEach(card => {

        const name = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = name.includes(searchValue);
        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("no-results").style.display =
        visibleCount === 0 ? "block" : "none";

}

searchButton.addEventListener("click", () => {
    selectedCategory = "All";

    categoryButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === "All"
        );
    });

    filterDestinations();

    document.getElementById("destinations").scrollIntoView({
        behavior: "smooth"
    });
});

searchInput.addEventListener("input", filterDestinations);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchButton.click();
    }
});

// Category filtering

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterDestinations();

    });

});

// Set All Places as default

document.querySelector('[data-category="All"]').classList.add("active");

// Explore destination buttons

document.querySelectorAll(".explore-btn").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".destination-card");
        const place = card.querySelector("h3").textContent;

        alert("You selected " + place + "! More travel information coming soon.");

    });

});

// Travel package selection

function showPackage(packageName) {
    alert("You selected the " + packageName +
          ". Thank you for your interest!");
}

// Login form

document.getElementById("login-form").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Login form submitted successfully! (Demo only)");

    this.reset();
    closeLogin();
});

// Signup form

document.getElementById("signup-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    alert("Account registration successful! (Demo only)");

    this.reset();
    closeSignup();
});
