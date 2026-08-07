(() => {
  const music = document.querySelector('#background-music');
  const musicToggle = document.querySelector('#music-toggle');
  const musicPreferenceKey = 'our-anniversary-music-preference';
  const musicPositionKey = 'our-anniversary-music-position';
  let musicStarted = false;
  let musicAllowed = true;

  const updateMusicControl = (isPlaying) => {
    if (!musicToggle) return;
    musicToggle.classList.toggle('is-playing', isPlaying);
    musicToggle.setAttribute('aria-pressed', String(isPlaying));
    musicToggle.setAttribute('aria-label', isPlaying ? 'Pause our song' : 'Play our song');
    const label = musicToggle.querySelector('.music-label');
    if (label) label.textContent = isPlaying ? 'our song is playing' : 'play our song';
  };

  const playMusic = () => {
    if (!music) return;
    music.volume = 0.35;
    music.play().then(() => {
      musicStarted = true;
      updateMusicControl(true);
      try { localStorage.setItem(musicPreferenceKey, 'playing'); } catch { /* Storage is optional. */ }
    }).catch(() => updateMusicControl(false));
  };

  if (music) {
    try {
      const savedPosition = Number(sessionStorage.getItem(musicPositionKey));
      if (Number.isFinite(savedPosition) && savedPosition > 0) {
        music.addEventListener('loadedmetadata', () => { music.currentTime = savedPosition; }, { once: true });
      }
      musicAllowed = localStorage.getItem(musicPreferenceKey) !== 'paused';
      if (musicAllowed) playMusic();
    } catch { playMusic(); }

    window.addEventListener('pagehide', () => {
      try { sessionStorage.setItem(musicPositionKey, String(music.currentTime)); } catch { /* Storage is optional. */ }
    });
    document.addEventListener('pointerdown', () => {
      if (musicAllowed && !musicStarted && music.paused) playMusic();
    }, { once: true });
  }

  if (musicToggle && music) {
    musicToggle.addEventListener('click', () => {
      if (music.paused) {
        musicAllowed = true;
        playMusic();
      } else {
        music.pause();
        musicStarted = false;
        musicAllowed = false;
        updateMusicControl(false);
        try { localStorage.setItem(musicPreferenceKey, 'paused'); } catch { /* Storage is optional. */ }
      }
    });
  }

  const messageCanvas = document.querySelector('#message-canvas');
  const messageCover = document.querySelector('#message-cover');
  const messageHeart = document.querySelector('#message-heart');
  const messageReplay = document.querySelector('#message-replay');
  const openMessage = () => {
    if (!messageCanvas || messageCanvas.classList.contains('is-open')) return;
    messageCanvas.classList.add('is-open');
    document.body.classList.add('is-reading-message');
    messageHeart?.setAttribute('aria-expanded', 'true');
  };
  const resetMessage = () => {
    if (!messageCanvas) return;
    messageCanvas.classList.remove('is-open');
    document.body.classList.remove('is-reading-message');
    messageHeart?.setAttribute('aria-expanded', 'false');
  };
  if (messageHeart) messageHeart.addEventListener('click', openMessage);
  if (messageReplay) messageReplay.addEventListener('click', resetMessage);

  const dialog = document.querySelector('#story-dialog');
  const title = document.querySelector('#story-title');
  const story = document.querySelector('#story-text');
  const dialogPhoto = document.querySelector('#dialog-photo');
  const dialogImage = document.querySelector('#dialog-image');
  document.querySelectorAll('.polaroid').forEach((card) => {
    card.addEventListener('click', () => {
      title.textContent = card.dataset.title;
      story.textContent = card.dataset.story;
      dialogPhoto.style.backgroundColor = getComputedStyle(card).getPropertyValue('--photo-color');
      const image = card.querySelector('.snapshot-image');
      if (dialogImage && image) {
        dialogImage.src = image.currentSrc || image.src;
        dialogImage.alt = image.alt;
      }
      dialog.showModal();
    });
  });
  const closeDialog = document.querySelector('.dialog-close');
  if (dialog && closeDialog) {
    closeDialog.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  }

  document.querySelectorAll('.sticky').forEach((note) => {
    note.addEventListener('click', () => note.classList.toggle('is-lifted'));
  });

  const checklist = document.querySelector('#date-checklist');
  const progress = document.querySelector('#progress-label');
  const completion = document.querySelector('#completion-note');
  if (checklist && progress && completion) {
    const storageKey = 'our-anniversary-date-checklist';
    const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { saved = {}; }
    boxes.forEach((box) => { box.checked = Boolean(saved[box.dataset.item]); });
    const update = () => {
      const checked = boxes.filter((box) => box.checked).length;
      progress.textContent = `${checked} / ${boxes.length} done`;
      completion.hidden = checked !== boxes.length;
      checklist.closest('.checklist-paper')?.classList.toggle('is-complete', checked === boxes.length);
      const state = Object.fromEntries(boxes.map((box) => [box.dataset.item, box.checked]));
      try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Storage is optional. */ }
    };
    boxes.forEach((box) => box.addEventListener('change', update));
    update();
  }
})();
