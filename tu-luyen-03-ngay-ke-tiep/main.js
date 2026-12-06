// Tự luyện 3 – Tìm ngày kế tiếp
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
const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const nextButton = document.getElementById("btn-next");
const resultElement = document.getElementById("result");
nextButton.addEventListener("click", function () {
    const day = Number(dayInput.value);
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);
    // 1. Tính số ngày của tháng đang nhập (giống Bài 5)
    const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    let daysInMonth;
    switch (month) {
        case JANUARY:
        case MARCH:
        case MAY:
        case JULY:
        case AUGUST:
        case OCTOBER:
        case DECEMBER:
            daysInMonth = 31;
            break;
        case APRIL:
        case JUNE:
        case SEPTEMBER:
        case NOVEMBER:
            daysInMonth = 30;
            break;
        case FEBRUARY:
            daysInMonth = isLeapYear ? 29 : 28;
            break;
        default:
            daysInMonth = 0;   // tháng không hợp lệ
    }
    // 2. Kiểm tra ngày hợp lệ
    const isValidDate = year > 0 && daysInMonth > 0 && day >= 1 && day <= daysInMonth;
    let message;
    if (!isValidDate) {
        message = "Ngày không hợp lệ.";
    } else {
        // 3. Tính ngày kế tiếp
        let nextDay = day + 1;
        let nextMonth = month;
        let nextYear = year;
        if (nextDay > daysInMonth) {
            nextDay = 1;
            nextMonth++;
            if (nextMonth > DECEMBER) {
                nextMonth = JANUARY;
                nextYear++;
            }
        }
        message = "Ngày kế tiếp: " + nextDay + "/" + nextMonth + "/" + nextYear;
    }
    resultElement.textContent = message;
});