let form = document.getElementById("form");
let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let password2 = document.getElementById("pass2");


form.addEventListener("submit", (e) => {
    e.preventDefault();
    validateForm();
});

const setError = (element, message) => {
    let ctrl = element.parentElement;
    let error = ctrl.querySelector(".error");
    error.innerText = message;
    ctrl.classList.add("fail");
    ctrl.classList.remove("success");
};

const setSuccess = (element) => {
    let ctrl = element.parentElement;
    let error = ctrl.querySelector(".error");
    error.innerText = "";
    ctrl.classList.add("success");
    ctrl.classList.remove("fail");
};

const isValidEmail = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}


let validateForm = () => {

    let userValue = username.value.trim();
    let emailValue = email.value.trim();
    let passValue = password.value.trim();
    let pass2Value = password2.value.trim();

    if (userValue === "") {
        setError(username, "Username is required.");
    } else {
        setSuccess(username);
    }

    if (emailValue === "") {
        setError(email, "Email is required.");
    } else if (!isValidEmail(emailValue)) {
        setError(email, "Enter a valid Email ID.");
    } else {
        setSuccess(email);
    }

    if (passValue === "") {
        setError(password, "Password is required.");
    } else if (passValue.length < 8) {
        setError(password, "Enter password with at least 8 characters.");
    } else {
        setSuccess(password);
    }

    if (pass2Value === "") {
        setError(password2, "Confirm your Password.");
    } else if ( pass2Value !== passValue ) {
        setError(password2, "Passwords doesn't match.");
    } else if ( passValue.length < 8) {
        setError(password2, "Confirm the password that is at least 8 characters long."); 
    }  else {
        setSuccess(password2);
    }




};