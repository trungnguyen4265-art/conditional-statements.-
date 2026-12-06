// Bài 7 – Kiểm tra đăng nhập hệ thống
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "Admin@123";
const STUDENT_USERNAME = "student";
const STUDENT_PASSWORD = "Student@123";
const LOCKED_USERNAME = "guest";
const MIN_PASSWORD_LENGTH = 6;
const MAX_FAILED_ATTEMPTS = 3;
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("btn-login");
const messageElement = document.getElementById("message");
let failedAttempts = 0;
loginButton.addEventListener("click", function () {
    const username = usernameInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    // 1. Kiểm tra dữ liệu nhập
    if (username === "" && password === "") {
        messageElement.textContent = "Vui lòng nhập tên đăng nhập và mật khẩu.";
    } else if (username === "") {
        messageElement.textContent = "Vui lòng nhập tên đăng nhập.";
    } else if (password === "") {
        messageElement.textContent = "Vui lòng nhập mật khẩu.";
    } else if (password.length < MIN_PASSWORD_LENGTH) {
        messageElement.textContent = "Mật khẩu phải có ít nhất " + MIN_PASSWORD_LENGTH + " ký tự.";
    } else {
        // 2. Tìm tài khoản theo tên đăng nhập
        let correctPassword = "";
        let role = "";
        let isLocked = false;
        switch (username) {
            case ADMIN_USERNAME:
                correctPassword = ADMIN_PASSWORD;
                role = "admin";
                break;
            case STUDENT_USERNAME:
                correctPassword = STUDENT_PASSWORD;
                role = "student";
                break;
            case LOCKED_USERNAME:
                isLocked = true;
                break;
            default:
            // không khớp tài khoản nào: giữ role = ""
        }
        // 3. Kiểm tra trạng thái và mật khẩu
        const isUnknownUser = role === "" && !isLocked;
        if (isUnknownUser) {
            messageElement.textContent = "Tài khoản không tồn tại.";
        } else if (isLocked) {
            messageElement.textContent = "Tài khoản đã bị khoá. Vui lòng liên hệ quản trị viên.";
        } else if (password !== correctPassword) {
            failedAttempts++;
            const remaining = MAX_FAILED_ATTEMPTS - failedAttempts;
            if (remaining > 0) {
                messageElement.textContent = "Sai mật khẩu. Bạn còn " + remaining + " lần thử.";
            } else {
                messageElement.textContent = "Bạn đã nhập sai " + MAX_FAILED_ATTEMPTS + " lần. Chức năng đăng nhập bị tạm khoá.";
                loginButton.disabled = true;
            }
        } else {
            failedAttempts = 0;
            const roleName = role === "admin" ? "Quản trị viên" : "Học viên";
            messageElement.textContent = "Đăng nhập thành công! Xin chào " + roleName + " (" + username + ").";
        }
    }
});