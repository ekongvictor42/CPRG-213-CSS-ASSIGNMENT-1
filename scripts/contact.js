let form = document.querySelector("form");
let nameInput = document.getElementById("user-name");
let emailInput = document.getElementById("user-email");
let messageInput = document.getElementById("user-message");
let result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (nameInput.value !== "" && emailInput.value !== "" && messageInput.value !== "") {
        result.textContent = "Thank you for contacting us!";
        nameInput.value = "";
        emailInput.value = "";
        messageInput.value = "";
    }
});
