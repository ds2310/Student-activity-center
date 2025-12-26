// DOM Elements
let signupPopup = document.getElementById("signupPopup");
let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let email = document.getElementById("email");
let password = document.getElementById("password");
let rePassword = document.getElementById("rePassword");
let role = document.getElementById("role");

let loginUser = document.getElementById("loginUser");
let loginPwd = document.getElementById("loginPwd");

// Show / Close Signup
function showSignup() {
    signupPopup.style.display = "flex";
}
function closeSignup() {
    signupPopup.style.display = "none";
}

// LocalStorage for storing users
function createAccount() {
    if(!firstName.value || !lastName.value || !email.value || !password.value || !rePassword.value){
        alert("Please fill all fields!");
        return;
    }
    if(password.value !== rePassword.value){
        alert("Passwords do not match!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push({
        fname: firstName.value,
        lname: lastName.value,
        email: email.value,
        password: password.value,
        role: role.value
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("Account Created Successfully!");

    // Reset
    firstName.value = "";
    lastName.value = "";
    email.value = "";
    password.value = "";
    rePassword.value = "";
    closeSignup();
}

// Login
function signIn() {
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    let user = users.find(u => u.email === loginUser.value && u.password === loginPwd.value);

    if(user){
        alert("Login Successful!");
        if(user.role === "student") window.location.href = "student_dashboard.html";
        else window.location.href = "admin_dashboard.html";
    } else {
        alert("Invalid Credentials!");
    }
}