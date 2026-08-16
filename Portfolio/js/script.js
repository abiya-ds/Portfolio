/* =================================
MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
navLinks.classList.toggle("active");
});

/* Close mobile menu after clicking a link */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

```
link.addEventListener("click", function () {
    navLinks.classList.remove("active");
});
```

});

/* =================================
CONTACT FORM VALIDATION
================================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

```
event.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();

const emailPattern =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

if (name.length < 2) {

    formMessage.textContent =
        "Please enter a valid name.";

    formMessage.style.color = "#dc2626";

    return;
}

if (!emailPattern.test(email)) {

    formMessage.textContent =
        "Please enter a valid email address.";

    formMessage.style.color = "#dc2626";

    return;
}

if (message.length < 10) {

    formMessage.textContent =
        "Message should contain at least 10 characters.";

    formMessage.style.color = "#dc2626";

    return;
}


formMessage.textContent =
    "Thank you! Your message has been validated successfully.";

formMessage.style.color = "#16a34a";

contactForm.reset();
```

});

/* =================================
CURRENT YEAR
================================= */

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();

/* =================================
SCROLL REVEAL EFFECT
================================= */

const revealElements = document.querySelectorAll(
".skill-card, .project-card, .experience-card, .info-box, .contact-item"
);

const revealObserver = new IntersectionObserver(
function (entries) {

```
    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);
        }

    });

},
{
    threshold: 0.15
}
```

);

revealElements.forEach(function (element) {

```
element.style.opacity = "0";
element.style.transform = "translateY(20px)";
element.style.transition =
    "opacity 0.6s ease, transform 0.6s ease";

revealObserver.observe(element);
```

});
