
// Set Location

function setLocation() {

    let location = prompt("Enter your current location:");

    if (location) {
        alert("Your location is set to " + location);
    }

}


// Search Route

function searchRoute() {

    let start = prompt("Enter your starting location:");
    let destination = prompt("Enter your destination:");

    if (start && destination) {
        alert("Searching for routes from " + start + " to " + destination);
    }

}


// Book Route

function bookRoute(route) {

    if (route) {
        alert("You selected the " + route + " route.");
    }

    else {
        alert("Choose a route to book.");
    }

}


// View Route Details

function viewDetails(route) {

    alert("Viewing details for " + route);

}
