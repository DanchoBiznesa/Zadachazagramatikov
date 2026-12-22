// app.js – свързва бутоните, камерата и разпознаването

const $ = id => document.getElementById(id);
const fileInput = $("fileInput"), cameraButton = $("cameraButton"), snapButton = $("snapButton");
const video = $("video"), canvas = $("canvas"), results = $("results"), statusText = $("status");


const MAX_SIZE = 1000; // големите снимки се смаляват, за да се обработват по-бързо

// Позволява или забранява контролите (за да не тръгнат два анализа наведнъж)
function setBusy(busy) {
  fileInput.disabled = cameraButton.disabled = snapButton.disabled = busy;
}
