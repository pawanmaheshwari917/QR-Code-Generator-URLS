const qrText = document.getElementById("qrText");
const qrColor = document.getElementById("qrColor");
const bgColor = document.getElementById("bgColor");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");
const qrDisplay = document.getElementById("qrDisplay");
const message = document.getElementById("message");

// Store generated QR Code
let qrCode = null;


// =====================================
// SHOW MESSAGE
// =====================================

function showMessage(text, type) {
    message.textContent = text;
    message.className = "message mt-3 " + type;
}


// =====================================
// GENERATE QR CODE
// =====================================

function generateQRCode() {

    const text = qrText.value.trim();

    // Check Empty Input
    if (text === "") {
        showMessage("Please enter some text or URL!", "error");
        return;
    }

    // Check QR Code Library
    if (typeof QRCode === "undefined") {
        showMessage("QR Code library could not load. Check your internet connection.", "error");
        return;
    }

    // Clear Previous QR Code
    qrDisplay.innerHTML = "";

    // Create QR Code
    qrCode = new QRCode(qrDisplay, {
        text: text,
        width: 200,
        height: 200,
        colorDark: qrColor.value,
        colorLight: bgColor.value,
        correctLevel: QRCode.CorrectLevel.H
    });

    // Enable Download Button
    downloadBtn.disabled = false;

    // Show Success Message
    showMessage("QR Code generated successfully!", "success");
}


// =====================================
// DOWNLOAD QR CODE AS PNG
// =====================================

function downloadQRCode() {

    const canvas = qrDisplay.querySelector("canvas");
    const image = qrDisplay.querySelector("img");

    if (canvas) {

        const link = document.createElement("a");

        link.download = "my-qr-code.png";
        link.href = canvas.toDataURL("image/png");

        link.click();

    } else if (image && image.src) {

        const link = document.createElement("a");

        link.download = "my-qr-code.png";
        link.href = image.src;

        link.click();

    } else {

        showMessage("Please generate a QR Code first!", "error");
        return;
    }

    showMessage("QR Code downloaded successfully!", "success");
}


// =====================================
// CLEAR ALL FIELDS
// =====================================

function clearQRCode() {

    // Clear Input
    qrText.value = "";

    // Reset Colors
    qrColor.value = "#2563eb";
    bgColor.value = "#ffffff";

    // Clear QR Preview
    qrDisplay.innerHTML = `
        <div class="placeholder-icon">
            <i class="bi bi-qr-code"></i>
        </div>
        <p>Your QR Code will appear here</p>
    `;

    // Reset QR Code
    qrCode = null;

    // Disable Download Button
    downloadBtn.disabled = true;

    // Clear Message
    message.textContent = "";
    message.className = "message mt-3";
}


// =====================================
// EVENT LISTENERS
// =====================================

// Generate QR Code
generateBtn.addEventListener("click", generateQRCode);

// Download QR Code
downloadBtn.addEventListener("click", downloadQRCode);

// Clear All
clearBtn.addEventListener("click", clearQRCode);


// =====================================
// END OF QR CODE GENERATOR
// =====================================

