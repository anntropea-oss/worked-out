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

// RSS remains usable without JavaScript: expand the explanation and copy the field.
for (const button of document.querySelectorAll("[data-copy-feed]")) {
  button.hidden = false;
  button.addEventListener("click", async () => {
    const input = document.getElementById(button.dataset.copyFeed);
    const status = button
      .closest(".rss-instructions")
      .querySelector("[data-copy-status]");
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(input.value);
      status.textContent =
        "RSS feed URL copied. Paste it into your podcast app.";
    } catch {
      input.focus();
      input.select();
      status.textContent =
        "Select and copy the feed address above, then paste it into your podcast app.";
    }
  });
}
