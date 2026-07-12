// ===============================
// Aura Unisex Salon - JavaScript
// ===============================

// Welcome Message
window.onload = function () {
    console.log("Welcome to Aura Unisex Salon Website!");
};

// Booking Form
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector('input[type="text"]').value.trim();
        const phone = document.querySelector('input[type="tel"]').value.trim();
        const date = document.querySelector('input[type="date"]').value;
        const service = document.querySelector("select").value;

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        if (phone.length < 10) {
            alert("Please enter a valid phone number.");
            return;
        }

        if (date === "") {
            alert("Please select an appointment date.");
            return;
        }

        alert(
            "🎉 Thank you " +
            name +
            "!\n\nYour appointment request has been received.\n\n" +
            "Service: " + service +
            "\nDate: " + date
        );

        form.reset();
    });
}

// Navbar Active Effect
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function () {

        links.forEach(item => {
            item.style.color = "white";
        });

        this.style.color = "gold";
    });
});

// Hero Button
const heroButton = document.querySelector(".hero button");

if (heroButton) {
    heroButton.addEventListener("click", function () {
        document.querySelector(".booking").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// Gallery Images
const images = document.querySelectorAll(".gallery img");

images.forEach(image => {

    image.addEventListener("click", function () {

        alert("Beautiful Salon Image ❤️");

    });

});

// Contact Button
const contactButton = document.querySelector(".contact button");

if (contactButton) {

    contactButton.addEventListener("click", function () {

        alert("WhatsApp feature will be connected later.");

    });

}

// Footer Year
const year = new Date().getFullYear();

const footer = document.querySelector("footer p:last-child");

if (footer) {

    footer.innerHTML = "© " + year + " Aura Unisex Salon. All Rights Reserved.";

}

console.log("Website Loaded Successfully 🚀");