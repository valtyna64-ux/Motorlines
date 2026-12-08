

document.addEventListener("DOMContentLoaded", function () {

    const boton = document.getElementById("menu-toggle");
    const menu = document.getElementById("nav-menu");
    const fondo = document.getElementById("menu-overlay");

    if (!boton || !menu || !fondo) {
        console.error("No se encontraron los elementos del menú");
        return;
    }

    boton.addEventListener("click", function () {

        menu.classList.toggle("active");
        fondo.classList.toggle("active");

        boton.textContent = menu.classList.contains("active") ? "✕" : "☰";

        document.body.style.overflow =
            menu.classList.contains("active") ? "hidden" : "";

    });

    fondo.addEventListener("click", function () {
        menu.classList.remove("active");
        fondo.classList.remove("active");
        boton.textContent = "☰";
        document.body.style.overflow = "";
    });

    menu.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            menu.classList.remove("active");
            fondo.classList.remove("active");
            boton.textContent = "☰";
            document.body.style.overflow = "";
        });
    });

});
