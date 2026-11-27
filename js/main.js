const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

function setMenu(isOpen) {
    const icon = menuToggle.querySelector("i");

    if (isOpen) {
        navMenu.classList.add("open");
        icon.className = "bi bi-x";         
        menuToggle.setAttribute("aria-label", "Tutup menu");
    } else {
        navMenu.classList.remove("open");
        icon.className = "bi bi-list";        
        menuToggle.setAttribute("aria-label", "Buka menu");
    }

    menuToggle.setAttribute("aria-expanded", isOpen);
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.contains("open");
        setMenu(!isOpen);
    });

    const menuLinks = navMenu.querySelectorAll("a");
    for (let i = 0; i < menuLinks.length; i++) {
        menuLinks[i].addEventListener("click", function () {
            setMenu(false);
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            setMenu(false);
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 800) {
            setMenu(false);
        }
    });
}