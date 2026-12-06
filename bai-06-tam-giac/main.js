// Bài 6 – Kiểm tra và phân loại tam giác
const EPSILON = 1e-9;
const aInput = document.getElementById("a");
const bInput = document.getElementById("b");
const cInput = document.getElementById("c");
const checkButton = document.getElementById("btn-check");
const resultElement = document.getElementById("result");
checkButton.addEventListener("click", function () {
    const a = Number(aInput.value);
    const b = Number(bInput.value);
    const c = Number(cInput.value);
    const isPositive = a > 0 && b > 0 && c > 0;
    const isTriangle = isPositive && a + b > c && a + c > b && b + c > a;
    if (!isTriangle) {
        resultElement.textContent = "Ba cạnh này không tạo thành tam giác.";
    } else {
        const isEquilateral = a === b && b === c;
        const isIsosceles = a === b || b === c || a === c;
        const isRight =
            Math.abs(a * a + b * b - c * c) < EPSILON ||
            Math.abs(a * a + c * c - b * b) < EPSILON ||
            Math.abs(b * b + c * c - a * a) < EPSILON;
        let type;
        if (isEquilateral) {
            type = "Tam giác đều";
        } else if (isRight && isIsosceles) {
            type = "Tam giác vuông cân";
        } else if (isRight) {
            type = "Tam giác vuông";
        } else if (isIsosceles) {
            type = "Tam giác cân";
        } else {
            type = "Tam giác thường";
        }
        const perimeter = a + b + c;
        resultElement.textContent = type + " – chu vi: " + perimeter;
    }
});