document.querySelectorAll('.color-item').forEach(item => {
        const colorInput = item.querySelector('input[type="color"]');
        const textInput  = item.querySelector('input[type="text"]');

        colorInput.addEventListener('input', () => {
            textInput.value = colorInput.value;
    });
});

/* PAYMENT */
const paymentSelect = document.getElementById("paymentSelect");
const paymentResult = document.getElementById("paymentResult");

paymentSelect.addEventListener("change", () => {
    paymentResult.innerHTML = "";

    if (paymentSelect.value === "qris") {
        paymentResult.innerHTML = `
            <div class="qris-box">
                <img src="img/qris.png" alt="QRIS">
                <p>Scan QR untuk pembayaran</p>
            </div>
        `;
    }

    if (paymentSelect.value === "va") {
        const vaNumber = "88" + Math.floor(100000000 + Math.random() * 900000000);
        paymentResult.innerHTML = `
            <div class="va-box">
                <p>Virtual Account</p>
                <strong>${vaNumber}</strong>
            </div>
        `;
    }
});