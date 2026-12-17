
// 1. Welcome Message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Mehandi Artist Swathi website!");

});


// 2. Mobile Navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("active");

    });

}


// 3. Contact Form Validation
const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        contactForm.reset();

    });

}


// 4. Current Year in Footer
const yearElement = document.querySelector("#currentYear");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 5. Booking Button Message
const bookingButton = document.querySelector(".booking-btn");

if (bookingButton) {

    bookingButton.addEventListener("click", function () {

        alert("Thank you for choosing our Mehandi services!");

    });

}
