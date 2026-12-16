// Get variable
const redLight = document.getElementById("red");
const yellowLight = document.getElementById("yellow");
const greenLight = document.getElementById("green");
const switchBtn = document.getElementById("switchBtn");

// Initial value
redLight.style.background = "red";
let current = "red";

// Switch lights
function switchLight() {
    // Kunci tombol dan nyalakan lampu kuning sebagai transisi
    switchBtn.disabled = true;
    redLight.style.background = "#444";
    greenLight.style.background = "#444";
    yellowLight.style.background = "yellow";

    // Pindah ke lampu berikutnya setelah 1.5 detik (1500 ms)
    setTimeout(() => {
        yellowLight.style.background = "#444";

        if (current === "red") {
            greenLight.style.background = "green";
            current = "green";
        } else if (current === "green") {
            redLight.style.background = "red";
            current = "red";
        }

        // Aktifkan kembali tombol setelah transisi selesai
        switchBtn.disabled = false;
    }, 1500);
}

switchBtn.addEventListener("click", switchLight);