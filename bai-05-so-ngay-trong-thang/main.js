// Bài 5 – Tính số ngày trong tháng
const JANUARY = 1;
const FEBRUARY = 2;
const MARCH = 3;
const APRIL = 4;
const MAY = 5;
const JUNE = 6;
const JULY = 7;
const AUGUST = 8;
const SEPTEMBER = 9;
const OCTOBER = 10;
const NOVEMBER = 11;
const DECEMBER = 12;
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");
calculateButton.addEventListener("click", function () {
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);
    if (year <= 0) {
        resultElement.textContent = "Năm phải là số nguyên dương.";
    } else {
        const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
        let days;
        switch (month) {
            case JANUARY:
            case MARCH:
            case MAY:
            case JULY:
            case AUGUST:
            case OCTOBER:
            case DECEMBER:
                days = 31;
                break;
            case APRIL:
            case JUNE:
            case SEPTEMBER:
            case NOVEMBER:
                days = 30;
                break;
            case FEBRUARY:
                days = isLeapYear ? 29 : 28;
                break;
            default:
                days = 0;
        }
        if (days === 0) {
            resultElement.textContent = "Tháng không hợp lệ (phải từ 1 đến 12).";
        } else {
            resultElement.textContent = "Tháng " + month + "/" + year + " có " + days + " ngày.";
        }
    }
});