// Bài 3 – Tìm số lớn nhất trong ba số
const aInput = document.getElementById("a");
const bInput = document.getElementById("b");
const cInput = document.getElementById("c");
const findButton = document.getElementById("btn-find");
const resultElement = document.getElementById("result");
findButton.addEventListener("click", function () {
    const isMissing = aInput.value === "" || bInput.value === "" || cInput.value === "";
    if (isMissing) {
        resultElement.textContent = "Vui lòng nhập đủ 3 số.";
    } else {
        const a = Number(aInput.value);
        const b = Number(bInput.value);
        const c = Number(cInput.value);
        let max;
        // Cách 1: if lồng nhau
        if (a > b) {
            if (a > c) {
                max = a;
            } else {
                max = c;
            }
        } else {
            if (b > c) {
                max = b;
            } else {
                max = c;
            }
        }
        // Cách 2: biểu thức điều kiện (toán tử 3 ngôi)
        const maxAB = a > b ? a : b;
        const maxByTernary = maxAB > c ? maxAB : c;
        resultElement.textContent = "Số lớn nhất: " + max + " (kiểm tra bằng toán tử 3 ngôi: " + maxByTernary + ")";
    }
});