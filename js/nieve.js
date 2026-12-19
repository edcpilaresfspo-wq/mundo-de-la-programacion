document.addEventListener("DOMContentLoaded", function() {

    const container = document.getElementById("snow-container");

    if (!container) {
        console.error("No se encontró snow-container");
        return;
    }

    const cantidad = 70;

    for (let i = 0; i < cantidad; i++) {

        const copo = document.createElement("span");

        copo.className = "snowflake";
        copo.innerHTML = "❄";

        copo.style.left = Math.random() * 100 + "vw";

        copo.style.fontSize =
            (8 + Math.random() * 15) + "px";

        copo.style.opacity =
            0.4 + Math.random() * 0.6;

        copo.style.animationDuration =
            (6 + Math.random() * 10) + "s";

        copo.style.animationDelay =
            (-Math.random() * 15) + "s";

        container.appendChild(copo);
    }

    console.log("¡Efecto de nieve activado!");

});
