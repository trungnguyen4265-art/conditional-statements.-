// Tự luyện 2 – Tính tiền điện theo bậc thang (bảng giá giả định)
const TIER_1_LIMIT = 50;     // kWh cuối của bậc 1
const TIER_2_LIMIT = 100;
const TIER_3_LIMIT = 200;
const TIER_4_LIMIT = 300;
const TIER_1_PRICE = 1800;   // đồng/kWh
const TIER_2_PRICE = 1900;
const TIER_3_PRICE = 2200;
const TIER_4_PRICE = 2800;
const TIER_5_PRICE = 3100;
const VAT_RATE = 0.08;       // thuế VAT 8%
// Tiền của một bậc khi dùng hết cả bậc đó
const FULL_TIER_1 = TIER_1_LIMIT * TIER_1_PRICE;                     // 90000
const FULL_TIER_2 = (TIER_2_LIMIT - TIER_1_LIMIT) * TIER_2_PRICE;    // 95000
const FULL_TIER_3 = (TIER_3_LIMIT - TIER_2_LIMIT) * TIER_3_PRICE;    // 220000
const FULL_TIER_4 = (TIER_4_LIMIT - TIER_3_LIMIT) * TIER_4_PRICE;    // 280000
const kwhInput = document.getElementById("kwh");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");
calculateButton.addEventListener("click", function () {
    const kwh = Number(kwhInput.value);
    const isInvalid = kwhInput.value === "" || kwh < 0;
    let message;
    if (isInvalid) {
        message = "Số kWh không hợp lệ.";
    } else {
        let amount;   // tiền điện chưa có VAT
        let tier;     // bậc cao nhất đã dùng
        if (kwh <= TIER_1_LIMIT) {
            amount = kwh * TIER_1_PRICE;
            tier = 1;
        } else if (kwh <= TIER_2_LIMIT) {
            amount = FULL_TIER_1 + (kwh - TIER_1_LIMIT) * TIER_2_PRICE;
            tier = 2;
        } else if (kwh <= TIER_3_LIMIT) {
            amount = FULL_TIER_1 + FULL_TIER_2 + (kwh - TIER_2_LIMIT) * TIER_3_PRICE;
            tier = 3;
        } else if (kwh <= TIER_4_LIMIT) {
            amount = FULL_TIER_1 + FULL_TIER_2 + FULL_TIER_3 + (kwh - TIER_3_LIMIT) * TIER_4_PRICE;
            tier = 4;
        } else {
            amount = FULL_TIER_1 + FULL_TIER_2 + FULL_TIER_3 + FULL_TIER_4 + (kwh - TIER_4_LIMIT) * TIER_5_PRICE;
            tier = 5;
        }
        const total = Math.round(amount * (1 + VAT_RATE));
        message = kwh === 0
            ? "Tiền điện: 0 đ"
            : "Tiền điện: " + total + " đ – bậc " + tier;
    }
    resultElement.textContent = message;
});