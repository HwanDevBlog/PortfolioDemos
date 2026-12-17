const player = document.querySelector("[data-demo-video]");
const placeholder = document.querySelector("#demo-placeholder");
const status = document.querySelector("#demo-status");
const videoUrl = new URL(player.dataset.demoVideo, document.baseURI);

function showPlayer() {
  player.hidden = false;
  placeholder.hidden = true;
}

player.addEventListener("loadedmetadata", showPlayer);
player.addEventListener("error", () => {
  if (placeholder.hidden) status.textContent = "영상을 재생할 수 없습니다 · 프로젝트 화면";
  placeholder.hidden = false;
  player.hidden = true;
});

async function loadVideo() {
  if (videoUrl.protocol === "file:") {
    player.src = videoUrl.href;
    return;
  }

  try {
    const response = await fetch(videoUrl, { method: "HEAD" });
    if (!response.ok || response.headers.get("content-type")?.includes("text/html")) return;
    player.src = videoUrl.href;
    showPlayer();
  } catch {
    // Keep the project preview available if the video cannot be reached.
  }
}

loadVideo();
