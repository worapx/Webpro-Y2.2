/** File : validator.js **/

function validateForm() {    

    let username = document.getElementById("Username").value;
    if (username.length < 5 ) {
        alert("Firstname must be filled out and at least 5 characters.");
        return false;
    }

    let email = document.getElementById("Email").value;
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Invalid email address");
        return false;
    }

    let phone = document.getElementById("Phone").value;
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Phone number must be 10 digits");
        return false;
    }

    let password = document.getElementById("Password").value;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordPattern.test(password)) {
        alert("Password must be at least 8 characters and include uppercase, lowercase, number, and special character.");
        return false;
    }

    let comfirmPassword = document.getElementById("ConfirmPassword").value;
    if (password !== comfirmPassword) {
        alert("Passwords do not match");
        return false;
    }

    alert("Form submitted successfully!");
}