// detector.js – всичко свързано с изкуствения интелект

// Папката с предварително обучените модели
const MODEL_URL = "https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/model/";

// Превод на емоциите, които моделът връща на английски
const EMOTIONS = {
  neutral: "Неутрално 😐",
  happy: "Щастие 😊",
  sad: "Тъга 😢",
  angry: "Гняв 😠",
  fearful: "Страх 😨",
  disgusted: "Отвращение 🤢",
  surprised: "Изненада 😲"
};

// Зарежда трите модела едновременно
function loadModels() {
  return Promise.all([
    faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),   // намира лицата
    faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL), // точки по очи, нос, уста
    faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)  // оценява емоцията
  ]);
}

// Приема canvas и връща списък с намерените лица и емоциите им
function detectEmotions(canvas) {
  // minConfidence: колко сигурен трябва да е моделът, че това е лице (0 до 1)
  const options = new faceapi.SsdMobilenetv1Options({ minConfidence: 0.4 });
  return faceapi
    .detectAllFaces(canvas, options)
    .withFaceLandmarks()
    .withFaceExpressions();
}
