document.addEventListener("DOMContentLoaded", function () {

    const menu = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav-menu");

    if (!menu || !nav) return;

    menu.addEventListener("click", function () {

        nav.classList.toggle("active");

        if (nav.classList.contains("active")) {
            menu.innerHTML = "✕";
        } else {
            menu.innerHTML = "☰";
        }

    });

});
    // Cerrar el menú al seleccionar una opción
    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", function () {
            nav.classList.remove("active");
            menu.innerHTML = "☰";
        });
    });

});


/* ==========================
   CARRUSEL HISTORIAS
========================== */

document.addEventListener("DOMContentLoaded", () => {

    // Solo en escritorio
    if (window.innerWidth <= 768) return;

    const slider = document.querySelector(".stories-container");

    if (!slider) return;

    const cards = [...slider.children];

    // Duplicar las tarjetas para efecto infinito
    cards.forEach(card => {
        slider.appendChild(card.cloneNode(true));
    });

    let current = 0;
    let paused = false;

    const gap = 30; // Debe ser igual al gap del CSS
    const cardWidth = cards[0].offsetWidth + gap;

    slider.style.transition = "transform 0.8s ease";

    function moveSlider() {

        if (paused) return;

        current++;

        slider.style.transform = `translateX(-${current * cardWidth}px)`;

        // Cuando termina el primer grupo de tarjetas
        if (current >= cards.length) {

            setTimeout(() => {

                slider.style.transition = "none";
                slider.style.transform = "translateX(0)";
                current = 0;

                // Fuerza el reflow
                slider.offsetHeight;

                slider.style.transition = "transform 0.8s ease";

            }, 800);

        }
    }

    setInterval(moveSlider, 4000);

    slider.addEventListener("mouseenter", () => {
        paused = true;
    });

    slider.addEventListener("mouseleave", () => {
        paused = false;
    });





/* ==========================
  prueba CARRUSEL 
========================== */

    document.addEventListener("DOMContentLoaded", () => {

    console.log("Carrusel iniciado");

    if (window.innerWidth <= 768) return;

    const slider = document.querySelector(".stories-container");

    console.log(slider);

    if (!slider) return;

    const cards = [...slider.children];

    console.log(cards.length);

    // resto del código...
});
});


/* ==========================
  velocidad video mercedes 
========================== 

const video = document.querySelector(".art-hero-video");

video.playbackRate = 0.7;


window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
*/
/* ==========================
  nieve
==========================
<script>
document.addEventListener("DOMContentLoaded", function () {

    const snowContainer = document.createElement("div");

    snowContainer.id = "snow-container";

    document.body.appendChild(snowContainer);

    const snowCount = 80;

    for (let i = 0; i < snowCount; i++) {

        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";
        snowflake.innerHTML = "❄";

        snowflake.style.left = Math.random() * 100 + "vw";

        snowflake.style.fontSize =
            (Math.random() * 12 + 5) + "px";

        snowflake.style.animationDuration =
            (Math.random() * 8 + 5) + "s";

        snowflake.style.animationDelay =
            (Math.random() * 10) + "s";

        snowflake.style.opacity =
            Math.random() * 0.7 + 0.3;

        snowContainer.appendChild(snowflake);
    }

});
</script> */


/* ==========================
  video mercedes actualizacion
========================== */

<script>
document.addEventListener("DOMContentLoaded", () => {

    const desktop = document.querySelector(".art-hero-desktop");
    const mobile = document.querySelector(".art-hero-mobile");

    if (desktop) desktop.playbackRate = 0.8;
    if (mobile) mobile.playbackRate = 1;

});
</script>





document.addEventListener("DOMContentLoaded", function () {

    const snowContainer = document.getElementById("christmas-snow");

    if (!snowContainer) return;

    const totalSnowflakes = 65;

    for (let i = 0; i < totalSnowflakes; i++) {

        const snowflake = document.createElement("span");

        snowflake.classList.add("snowflake");

        snowflake.innerHTML = "❄";

        snowflake.style.left = Math.random() * 100 + "%";

        snowflake.style.fontSize =
            (Math.random() * 9 + 5) + "px";

        snowflake.style.animationDuration =
            (Math.random() * 7 + 5) + "s";

        snowflake.style.animationDelay =
            (-Math.random() * 12) + "s";

        snowflake.style.opacity =
            Math.random() * 0.6 + 0.3;

        snowContainer.appendChild(snowflake);
    }

});

