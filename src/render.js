const videoElement = document.querySelector("video"); // tag
const startBtn = document.querySelector("#startBtn"); // id
const stopBtn = document.querySelector("#stopBtn");
const videoSelectBtn = document.querySelector("#videoSelectBtn");

const { desktopCapturer, remote, dialog } = require("electron");
const { Menu } = remote;
const { writeFile } = require("fs");

async function getVideoSources() {
  const inputSources = await desktopCapturer.getSources({
    types: ["window", "screen"],
  });

  const videoOptionMenu = Menu.buildFromTemplate(
    inputSources.map((source) => {
      return {
        label: source.name,
        click: () => selectSource(source),
      };
    })
  );
  videoOptionMenu.popup();
  // videoOptionMenu.
}

let mediaRecorder;
const recordedChunks = [];

// change the videoSource window to record
async function selectSource(source) {
  videoSelectBtn.innerHTML = source.name;

  const constraints = {
    audio: false,
    video: {
      mandatory: {
        chromeMediaSource: "desktop",
        chromeMediaSourceId: source.id,
      },
    },
  };
  // create a stream

  const stream = await navigator.mediaDevices.getUserMedia(constraints);

  //   preview the source

  videoElement.srcObject = stream;
  videoElement.play();

  //   create the media recorder

  const options = { mimieType: "video/webm;  codecs=vp9 " };

  mediaRecorder = new MediaRecorder(stream, options);

  //   register event handlers

  mediaRecorder.ondataavailable = handleDataAvailable;
  mediaRecorder.onstop = handleStop;
}

// capture all recirded chunks

function handleDataAvailable(e) {
  console.log("video data available");
  recordedChunks.push(e.data);
}

// save the video file on stop

async function handleStop(e) {
  const blob = new Blob(recordedChunks, {
    type: "video/webm;  codecs=vp9 ",
  });

  const buffer = Buffer.from(await blob.arrayBuffer());

  const { filePath } = await dialog.showSaveDialog({
    buttonLabel: "Save video",
    defaultPath: `vid-${Date.now()}.webm`,
  });

  console.log(filePath);

  writeFile(filePath, buffer, () => console.log("video saved successfully"));
}
