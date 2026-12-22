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
