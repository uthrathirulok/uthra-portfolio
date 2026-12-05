const roles = [
    "Software Developer",
    "Python Developer",
    "Data Engineer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const roleElement = document.querySelector("#home h3");

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (deleting) {
        roleElement.textContent = currentRole.substring(0, charIndex--);
    } else {
        roleElement.textContent = currentRole.substring(0, charIndex++);
    }

    if (!deleting && charIndex === currentRole.length + 1) {
        deleting = true;
        setTimeout(typeEffect, 1200);
        return;
    }

    if (deleting && charIndex < 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();
// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    "#about, #skills, .project, .education-item, #certifications, #contact"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

function revealOnScroll() {
    revealElements.forEach(function (element) {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < window.innerHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();