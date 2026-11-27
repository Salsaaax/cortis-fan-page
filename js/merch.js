const askForm = document.querySelector("#ask-form");
const formError = document.querySelector("#form-error");
const popup = document.querySelector("#popup");
const popupText = document.querySelector("#popup-text");
const popupClose = document.querySelector("#popup-close");

askForm.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const nama = document.querySelector("#nama").value.trim();
    const email = document.querySelector("#email").value.trim();
    const item = document.querySelector("#item").value.trim();

    if (nama === "" || email === "" || item === "") {
        formError.textContent = "Please fill in all fields.";
    } else {
        formError.textContent = "";
        popupText.textContent = "Hi " + nama + ", your question about " + item + " has been sent.";
        popup.classList.add("show");
        askForm.reset();     
    }
});

popupClose.addEventListener("click", function () {
    popup.classList.remove("show");
});