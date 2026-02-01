const { jsPDF } = window.jspdf;
let generatedPDF = null;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const MARGIN=50;
// A4 size @300 DPI
const A4_WIDTH = 2480;
const A4_HEIGHT = 3508;

// Passport size: 35x45mm @300 DPI
const PHOTO_W = 413;
const PHOTO_H = 531;

const STAMP_W=295;
const STAMP_H=295;
canvas.width = A4_WIDTH;
canvas.height = A4_HEIGHT;

function drawGrid(img, startY, areaHeight, photoW, photoH) {
  let x = MARGIN;
  let y = startY + MARGIN;

  while (y + photoH <= startY + areaHeight - MARGIN) {
    while (x + photoW <= A4_WIDTH - MARGIN) {
      ctx.drawImage(img, x, y, photoW, photoH);
      x += photoW + 20;
    }
    x = MARGIN;
    y += photoH + 20;
  }
}


function generate() {
  const file = document.getElementById("upload").files[0];
  if (!file) return alert("Upload an image!");

  const layout = document.getElementById("layout").value;

  const img = new Image();
  img.onload = () => {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (layout === "passport") {
      drawGrid(img, 0, A4_HEIGHT, PHOTO_W, PHOTO_H);
    }

    if (layout === "stamp") {
      drawGrid(img, 0, A4_HEIGHT, STAMP_W, STAMP_H);
    }

    if (layout === "combo") {
      drawGrid(img, 0, A4_HEIGHT / 2, PHOTO_W, PHOTO_H);
      drawGrid(img, A4_HEIGHT / 2, A4_HEIGHT / 2, STAMP_W, STAMP_H);
    }

    const imgData = canvas.toDataURL("image/jpeg", 1.0);

    generatedPDF = new jsPDF("p", "mm", "a4");
    generatedPDF.addImage(imgData, "JPEG", 0, 0, 210, 297);

    const btn = document.getElementById("downloadBtn");
    btn.disabled = false;
    btn.textContent = "Download PDF";
  };

  img.src = URL.createObjectURL(file);
}

function downloadPDF() {
  if (!generatedPDF) return;
  generatedPDF.save("passport-photo-sheet.pdf");
}


let adsLoaded = false;

document.getElementById("upload").addEventListener("change", () => {
  if (adsLoaded) return;
  adsLoaded = true;

  document.querySelectorAll('.adsbygoogle').forEach(ad => {
    (adsbygoogle = window.adsbygoogle || []).push({});
  });
});

