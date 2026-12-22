// app.js – свързва бутоните, камерата и разпознаването

const $ = id => document.getElementById(id);
const fileInput = $("fileInput"), cameraButton = $("cameraButton"), snapButton = $("snapButton");
const video = $("video"), canvas = $("canvas"), results = $("results"), statusText = $("status");


const MAX_SIZE = 1000; // големите снимки се смаляват, за да се обработват по-бързо

// Позволява или забранява контролите (за да не тръгнат два анализа наведнъж)
function setBusy(busy) {
  fileInput.disabled = cameraButton.disabled = snapButton.disabled = busy;
}

// Копира картинка или видео кадър върху canvas, като пази пропорциите
function drawToCanvas(source, width, height) {
  const scale = Math.min(1, MAX_SIZE / Math.max(width, height));
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  canvas.getContext("2d").drawImage(source, 0, 0, canvas.width, canvas.height);
  canvas.hidden = false;
}

// Чертае номерирана рамка около всяко лице
function drawBoxes(faces) {
  const ctx = canvas.getContext("2d");
  const size = Math.max(16, canvas.width / 35); // размер на номера
  faces.forEach((face, i) => {
    const { x, y, width, height } = face.detection.box;
    ctx.strokeStyle = ctx.fillStyle = "#4b3fd1";
    ctx.lineWidth = Math.max(2, canvas.width / 250);
    ctx.strokeRect(x, y, width, height);
    ctx.fillRect(x, y, size * 1.5, size * 1.4);
    ctx.fillStyle = "#fff";
    ctx.font = `bold ${size}px sans-serif`;
    ctx.fillText(i + 1, x + size * 0.4, y + size * 1.05);
  });
}

