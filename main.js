
var password = document.getElementById("password");
var eyeIcon = document.getElementById("eyeIcon");

eyeIcon.onclick = function () {
    if (password.type === "password") {
        password.type = "text";
        eyeIconIcon.src = "eye-close.png"; 
    } else {
        password.type = "password";
        eyeIconIcon.src = "eye-open.png"; 
    }
}
