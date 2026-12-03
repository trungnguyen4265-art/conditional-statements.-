// Bài 2 – Tính giá vé xem phim
const BASE_PRICE = 90000;       // giá vé tiêu chuẩn (đồng)
const MEMBER_DISCOUNT = 10000;  // thành viên được giảm thêm (đồng)
const CHILD_MAX_AGE = 12;       // dưới 12 tuổi là trẻ em
const SENIOR_MIN_AGE = 60;      // từ 60 tuổi là người cao tuổi
const ageInput = document.getElementById("age");
const memberCheckbox = document.getElementById("is-member");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");
calculateButton.addEventListener("click", function () {
    const age = Number(ageInput.value);
    const isMember = memberCheckbox.checked;
    const isInvalidAge = ageInput.value === "" || age < 0;
    if (isInvalidAge) {
        resultElement.textContent = "Tuổi không hợp lệ.";
    } else {
        const isDiscountAge = age < CHILD_MAX_AGE || age >= SENIOR_MIN_AGE;
        let price;
        if (isDiscountAge) {
            price = BASE_PRICE / 2;
        } else {
            price = BASE_PRICE;
        }
        if (isMember) {
            price -= MEMBER_DISCOUNT;
        }
        resultElement.textContent = "Giá vé: " + price + " đ";
    }
});