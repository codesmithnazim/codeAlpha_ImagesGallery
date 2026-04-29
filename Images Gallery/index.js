
let allImages = document.querySelectorAll("img")

allImages.forEach(e => {
    e.addEventListener("mouseenter", () => {
        e.style.transform = "scale(1.05) rotate(5deg)";
    });
    e.addEventListener("mouseleave", () => {
        e.style.transform = "scale(1)";
    });
});