const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    clearErrors();

    // Validate rỗng
    if (email.value.trim() === "") {
        showError(email, "Email không được để trống");
        isValid = false;
    }

    if (password.value.trim() === "") {
        showError(password, "Mật khẩu không được để trống");
        isValid = false;
    }

    if (!isValid) return;

    // Tài khoản demo đúng
    const correctEmail = "kien@gmail.com";
    const correctPassword = "12345678";

    // Sai tài khoản
    if (
        email.value !== correctEmail ||
        password.value !== correctPassword
    ) {
        showError(password, "Email hoặc mật khẩu không đúng");
        return;
    }

    //  Đăng nhập thành công → chuyển hướng
    window.location.href = "dashboard.html";
});

function showError(input, message) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector(".error-message");
    error.innerText = message;
}

function clearErrors() {
    const errors = document.querySelectorAll(".error-message");
    errors.forEach(error => error.innerText = "");
}
