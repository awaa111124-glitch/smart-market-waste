
document.addEventListener("DOMContentLoaded", () => {

    // LOADING SCREEN
    const loader = document.getElementById("loader");

    setTimeout(() => {
        if (loader) {
            loader.style.display = "none";
        }
    }, 3500);

    // NAVIGASI SIDEBAR
    const menuLinks = document.querySelectorAll(".menu-link");

    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

});
