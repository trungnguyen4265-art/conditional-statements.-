// Bài 4 – Tính chỉ số khối cơ thể (BMI)
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");
calculateButton.addEventListener("click", function () {
    const weight = Number(weightInput.value);       // kg
    const heightCm = Number(heightInput.value);     // cm
    const isValid = weight > 0 && heightCm > 0;
    if (!isValid) {
        resultElement.textContent = "Cân nặng và chiều cao phải lớn hơn 0.";
    } else {
        const heightM = heightCm / 100;
        const bmi = weight / (heightM * heightM);
        let category;
        if (bmi < 18.5) {
            category = "Gầy";
        } else if (bmi < 25) {
            category = "Bình thường";
        } else if (bmi < 30) {
            category = "Thừa cân";
        } else {
            category = "Béo phì";
        }
        resultElement.textContent = "BMI = " + bmi.toFixed(1) + " → " + category;
    }
});