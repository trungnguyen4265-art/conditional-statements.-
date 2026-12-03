// Bài 1 – Kiểm tra số chẵn, số lẻ
const numberInput = document.getElementById("number");
const checkButton = document.getElementById("btn-check");
const resultElement = document.getElementById("result");
checkButton.addEventListener("click", function () {
    const number = Number(numberInput.value);
    const isEven = number % 2 === 0;
    const isNegative = number < 0;
    let message;
    if (isEven) {
        message = number + " là số chẵn";
    } else {
        message = number + " là số lẻ";
    }
    if (isNegative) {
        message = message + " (số âm)";
    }
    resultElement.textContent = message + ".";
});