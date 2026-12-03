
// MOBILE MENU
function toggleMenu() {
    let nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}

// DROPDOWN MENU
function toggleDropdown() {
    let dropdown = document.querySelector(".dropdown");
    dropdown.classList.toggle("active");
}

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks").classList.remove("active");
        document.querySelector(".dropdown").classList.remove("active");
    });
});
