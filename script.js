
// Sign In

document.getElementById("loginForm").onsubmit = function(event) {

    event.preventDefault();

    alert("Welcome to RouteBright!");

};


// Create Account

document.getElementById("signupForm").onsubmit = function(event) {

    event.preventDefault();

    let password = document.getElementById("newPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {

        alert("Password must contain at least 8 characters.");

    }

    else if (password !== confirmPassword) {

        alert("Passwords do not match.");

    }

    else {
       
        if (email && password) {
    window.location.href = "home.html";
} else {
    alert("Please enter your details");
}

    }

};


// Forgot Password

document.getElementById("forgot").onclick = function(event) {

    event.preventDefault();

    alert("Password recovery is not available yet.");

};


// Use Current Location

document.getElementById("currentLocation").onclick = function() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            function(position) {

                alert("Your location has been accessed!");

            },

            function() {

                alert("Location access was not granted.");

            }

        );

    }

    else {

        alert("Location is not supported.");

    }

};


// Enter Location Manually

document.getElementById("manualLocation").onclick = function() {

    let location = prompt("Enter your location:");

    if (location) {

        alert("Your location is: " + location);

    }

};


// ================================
// ROUTE DETAILS PAGE
// ================================

function bookTicket() {
    alert("Your booking request has been started!");

    // This will later connect to your booking page.
    // window.location.href = "booking.html";
}
