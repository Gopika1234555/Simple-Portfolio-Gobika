function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

function submitForm() {
    const name = document.getElementById("name").value;
    alert("Hello " + name + "! Your message has been sent.");
    return false; // prevent actual form submission
}