const form = document.getElementById("registerForm");


form.addEventListener("submit", function (e) {
  e.preventDefault();


  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;


  if (password !== confirmPassword) {
    alert("Mật khẩu nhập lại không khớp!");
    return;
  }


  alert("Đăng ký thành công!");
});
