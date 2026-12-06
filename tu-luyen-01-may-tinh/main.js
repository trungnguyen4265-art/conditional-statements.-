// Tự luyện 1 – Máy tính bỏ túi
const firstInput = document.getElementById("first-number");
const operatorSelect = document.getElementById("operator");
const secondInput = document.getElementById("second-number");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");
calculateButton.addEventListener("click", function () {
    const isMissing = firstInput.value === "" || secondInput.value === "";
    let message;
    if (isMissing) {
        message = "Vui lòng nhập đủ hai số.";
    } else {
        const a = Number(firstInput.value);
        const b = Number(secondInput.value);
        const operator = operatorSelect.value;
        const isDivision = operator === "/" || operator === "%";
        if (isDivision && b === 0) {
            message = "Không thể chia cho 0.";
        } else {
            let result;
            let isValidOperator = true;
            switch (operator) {
                case "+":
                    result = a + b;
                    break;
                case "-":
                    result = a - b;
                    break;
                case "*":
                    result = a * b;
                    break;
                case "/":
                    result = a / b;
                    break;
                case "%":
                    result = a % b;
                    break;
                default:
                    isValidOperator = false;
            }
            message = isValidOperator
                ? a + " " + operator + " " + b + " = " + result
                : "Phép toán không hợp lệ.";
        }
    }
    resultElement.textContent = message;
});