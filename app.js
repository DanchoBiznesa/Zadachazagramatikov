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

// Показва процентите за всяко лице, подредени от най-висок към най-нисък
function showResults(faces) {
  faces.forEach((face, i) => {
    const sorted = Object.entries(EMOTIONS)
      .map(([key, name]) => ({ name, value: face.expressions[key] }))
      .sort((a, b) => b.value - a.value);

    const rows = sorted.map(e => `
      <div class="row">
        <span>${e.name}</span>
        <meter value="${e.value}" aria-label="${e.name}"></meter>
        <span>${Math.round(e.value * 100)}%</span>
      </div>`).join("");

    results.insertAdjacentHTML("beforeend",
      `<section class="face"><h2>Лице ${i + 1}: ${sorted[0].name}</h2>${rows}</section>`);
  });
}



// Основната стъпка: анализира това, което е в canvas
async function analyze() {
  setBusy(true);
  results.innerHTML = "";
  statusText.textContent = "Анализиране…";
  try {
    const faces = await detectEmotions(canvas);
    drawBoxes(faces);
    showResults(faces);
    statusText.textContent = faces.length
      ? `Намерени лица: ${faces.length}`
      : "Не е намерено лице. Опитайте с по-ясна и добре осветена снимка.";
  } catch (error) {
    console.error(error);
    statusText.textContent = "Анализът не успя. Презаредете страницата и опитайте пак.";
  }
  setBusy(false);
}


// Качване на снимка
fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  if (!file) return;
  stopCamera(video);
  snapButton.hidden = true;
  cameraButton.textContent = "Включи камерата";
  try {
    const image = await faceapi.bufferToImage(file); // файл -> картинка
    drawToCanvas(image, image.naturalWidth, image.naturalHeight);
    await analyze();
  } catch (error) {
    console.error(error);
    statusText.textContent = "Файлът не може да се отвори. Използвайте JPG или PNG.";
  }
  fileInput.value = ""; // за да може същата снимка да се избере отново
});

// Включване и изключване на камерата
cameraButton.addEventListener("click", async () => {
  if (cameraStream) {
    stopCamera(video);
    snapButton.hidden = true;
    cameraButton.textContent = "Включи камерата";
    return;
  }
  try {
    await startCamera(video);
    snapButton.hidden = false;
    cameraButton.textContent = "Изключи камерата";
    statusText.textContent = "Натиснете „Снимай“.";
  } catch (error) {
    console.error(error);
    stopCamera(video);
    statusText.textContent = "Няма достъп до камера. Можете да качите снимка.";
  }
});

// Взимане на кадър от камерата
snapButton.addEventListener("click", () => {
  if (!video.videoWidth) return; // камерата още не е готова
  drawToCanvas(video, video.videoWidth, video.videoHeight);
  analyze();
});

// Начало: зареждаме моделите и чак тогава отключваме бутоните
loadModels()
  .then(() => {
    setBusy(false);
    statusText.textContent = "Готово. Изберете снимка.";
  })
  .catch(error => {
    console.error(error);
    statusText.textContent = "Моделите не се заредиха. Проверете интернет връзката и презаредете.";
  });
