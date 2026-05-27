const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Name Validation
    if (name.length < 2) {
        alert("Name must be at least 2 characters");
        e.preventDefault();
        return;
    }

    // Email Validation
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email");
        e.preventDefault();
        return;
    }

    // Message Validation
    if (message.length < 5) {
        alert("Message must be at least 5 characters");
        e.preventDefault();
        return;
    }

});