// app.js – свързва бутоните, камерата и разпознаването

const $ = id => document.getElementById(id);
const fileInput = $("fileInput"), cameraButton = $("cameraButton"), snapButton = $("snapButton");
const video = $("video"), canvas = $("canvas"), results = $("results"), statusText = $("status");
