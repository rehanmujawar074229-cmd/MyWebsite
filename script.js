const form = document.querySelector("#contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    const formMessage = document.querySelector("#formMessage");

    if (name === "" || email === "" || message === "") {

        formMessage.textContent =
            "Please fill all fields.";

        return;
    }

    formMessage.textContent =
        "Message submitted successfully!";

    form.reset();

});
const themeButton = document.querySelector("#themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});