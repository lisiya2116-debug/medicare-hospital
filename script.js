
// MediCare Website JavaScript

// Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to MediCare Hospital!");
});

// Appointment Button
const appointmentButton = document.querySelector(".btn");

if (appointmentButton) {
    appointmentButton.addEventListener("click", function () {
        alert("Welcome to MediCare! Appointment page is coming soon.");
    });
}

// Navigation Menu Active Effect
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("You clicked: " + link.textContent);
    });
});

// Footer Message
console.log("MediCare website loaded successfully!");

/* Appointment Form Validation */

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("patientName").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const department = document.getElementById("department").value;
        const date = document.getElementById("date").value;

        if (name === "" || email === "" ||
            phone === "" || department === "" || date === "") {

            alert("Please fill all required fields!");

        } else {

            alert(
                "Appointment Request Submitted!\n\n" +
                "Patient Name: " + name +
                "\nDepartment: " + department +
                "\nDate: " + date
            );

            appointmentForm.reset();
        }

    });

}
alert("Your appointment request has been submitted successfully!");
alert("Your appointment request has been submitted successfully!");