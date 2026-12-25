const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".card, section:not(.hero)").forEach((element) => {
    element.classList.add("hidden");
    observer.observe(element);
});
const text = "Electronics & Communication Engineering Student ...";
let index = 0;

function typeEffect() {
    const typingElement = document.getElementById("typing");

    if (typingElement && index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 70);
    }
}

typeEffect();
