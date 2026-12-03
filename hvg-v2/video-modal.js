/* Homepage explainer video lightbox (vanilla JS, no third-party). */
(function () {
  var dialog = document.getElementById('video-lightbox');
  if (!dialog) return;

  var video = dialog.querySelector('video');
  var titleEl = document.getElementById('video-lightbox-title');
  var more = dialog.querySelector('.video-lightbox-more');
  var closeBtn = dialog.querySelector('.video-lightbox-close');
  var lastFocus = null;
  var closing = false;

  function resetVideo() {
    video.pause();
    try { video.currentTime = 0; } catch (e) {}
    if (video.getAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
  }

  function closeLightbox() {
    if (closing) return;
    closing = true;
    resetVideo();
    if (dialog.open) dialog.close();
    closing = false;
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  }

  function openFrom(btn) {
    lastFocus = document.activeElement;
    var src = btn.getAttribute('data-video-src');
    var title = btn.getAttribute('data-video-title') || 'Video';
    var page = btn.getAttribute('data-video-page') || '';
    var name = btn.getAttribute('data-video-name') || title;
    if (!src) return;

    titleEl.textContent = title;
    if (page) {
      more.href = page;
      more.hidden = false;
    } else {
      more.removeAttribute('href');
      more.hidden = true;
    }

    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.setAttribute('src', src);

    dialog.showModal();
    var playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === 'function') {
      playAttempt.catch(function () { /* controls remain if playback is blocked */ });
    }
    closeBtn.focus();

    if (typeof gtag === 'function') {
      gtag('event', 'video_open', { video_title: name });
    }
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-video-src]');
    if (!btn) return;
    e.preventDefault();
    openFrom(btn);
  });

  closeBtn.addEventListener('click', function () {
    closeLightbox();
  });

  dialog.addEventListener('cancel', function (e) {
    e.preventDefault();
    closeLightbox();
  });

  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) closeLightbox();
  });

  dialog.addEventListener('close', function () {
    if (!closing) resetVideo();
  });
})();
