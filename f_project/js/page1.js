// page1.js

window.addEventListener("load", function () {

    // Add animation class after page loads (optional)
    document.body.classList.add("loaded");

    // Redirect to landing page after 3 seconds
    setTimeout(function () {
        window.location.href = "landingpage.html";
    }, 3000);

});