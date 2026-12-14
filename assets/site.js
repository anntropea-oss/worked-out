// Transcript links work as ordinary anchors without JavaScript.
for (const link of document.querySelectorAll("[data-seek]")) {
  link.addEventListener("click", (event) => {
    const audio = document.getElementById("episode-audio");
    const seconds = Number(link.dataset.seek);
    if (!audio || !Number.isFinite(seconds) || seconds < 0) return;
    event.preventDefault();
    const seek = () => {
      audio.currentTime = seconds;
      audio.focus();
    };
    if (audio.readyState > 0) seek();
    else {
      audio.addEventListener("loadedmetadata", seek, { once: true });
      audio.load();
    }
    // Seeking never autoplays or changes volume.
  });
}
