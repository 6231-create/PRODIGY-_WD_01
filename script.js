// my javascript file

// changes navbar color when user scrolls
window.onscroll = function() {
    var navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("dark");
    } else {
        navbar.classList.remove("dark");
    }
}

// opens and closes the mobile menu
function openMenu() {
    var list = document.getElementById("nav-list");

    if (list.classList.contains("open")) {
        list.classList.remove("open");
    } else {
        list.classList.add("open");
    }
}
