//anim qd on charge
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll("h1, p, .links");

    // léger délai pour effet fluide
    setTimeout(() => {
        elements.forEach(el => el.classList.add("visible"));
    }, 200);
});
