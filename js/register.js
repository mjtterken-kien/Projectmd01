const form = document.querySelector('.register-form');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const repassword = document.getElementById('repassword');
const policy = document.getElementById('policy'); // checkbox

form.addEventListener('submit', function(e) {
    e.preventDefault(); // ngăn form submit

    let isValid = true;

    // Reset lỗi
    document.querySelectorAll('.error').forEach(span => span.textContent = '');

    // Họ và tên đệm
    if(firstName.value.trim() === '') {
        firstName.nextElementSibling.textContent = 'Họ và tên đệm không được để trống';
        isValid = false;
    }

    // Tên
    if(lastName.value.trim() === '') {
        lastName.nextElementSibling.textContent = 'Tên không được để trống';
        isValid = false;
    }

    // Email
    if(email.value.trim() === '') {
        email.nextElementSibling.textContent = 'Email không được để trống';
        isValid = false;
    } else if(!validateEmail(email.value.trim())) {
        email.nextElementSibling.textContent = 'Email không hợp lệ';
        isValid = false;
    }

    // Mật khẩu
    if(password.value.trim() === '') {
        password.nextElementSibling.textContent = 'Mật khẩu không được để trống';
        isValid = false;
    } else if(password.value.trim().length < 8) {
        password.nextElementSibling.textContent = 'Mật khẩu phải tối thiểu 8 ký tự';
        isValid = false;
    }

    // Re-password
    if(repassword.value.trim() === '') {
        repassword.nextElementSibling.textContent = 'Mật khẩu xác nhận không được để trống';
        isValid = false;
    } else if(password.value.trim() !== repassword.value.trim()) {
        repassword.nextElementSibling.textContent = 'Mật khẩu không trùng khớp';
        isValid = false;
    }

    // Checkbox xác nhận đăng ký
    if(!policy.checked) {
        policy.nextElementSibling.nextElementSibling.textContent = 'Bạn phải đồng ý với chính sách để đăng ký';
        isValid = false;
    }

    // Nếu tất cả hợp lệ
    if(isValid) {
        alert('Đăng ký thành công!');
        window.location.href = 'login.html'; // chuyển hướng
    }
});
