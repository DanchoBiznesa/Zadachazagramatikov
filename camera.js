// camera.js – управление на камерата (по желание)

let cameraStream = null; // активният видео поток, ако има такъв

// Иска разрешение и пуска камерата в подадения <video> елемент
async function startCamera(video) {
  cameraStream = await navigator.mediaDevices.getUserMedia({ video: true });
  video.srcObject = cameraStream;
  video.hidden = false;
  await video.play();
}

// Спира камерата и скрива видеото
function stopCamera(video) {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }
  video.srcObject = null;
  video.hidden = true;
}
