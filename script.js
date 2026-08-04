(() => {
  const messageCanvas = document.querySelector('#message-canvas');
  const messageCover = document.querySelector('#message-cover');
  const messageHeart = document.querySelector('#message-heart');
  const messageReplay = document.querySelector('#message-replay');
  const openMessage = () => {
    if (!messageCanvas || messageCanvas.classList.contains('is-open')) return;
    messageCanvas.classList.add('is-open');
    messageHeart?.setAttribute('aria-expanded', 'true');
  };
  const resetMessage = () => {
    if (!messageCanvas) return;
    messageCanvas.classList.remove('is-open');
    messageHeart?.setAttribute('aria-expanded', 'false');
  };
  if (messageHeart) messageHeart.addEventListener('click', openMessage);
  if (messageReplay) messageReplay.addEventListener('click', resetMessage);

  const dialog = document.querySelector('#story-dialog');
  const title = document.querySelector('#story-title');
  const story = document.querySelector('#story-text');
  const dialogPhoto = document.querySelector('#dialog-photo');
  document.querySelectorAll('.polaroid').forEach((card) => {
    card.addEventListener('click', () => {
      title.textContent = card.dataset.title;
      story.textContent = card.dataset.story;
      dialogPhoto.style.backgroundColor = getComputedStyle(card).getPropertyValue('--photo-color');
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
      const state = Object.fromEntries(boxes.map((box) => [box.dataset.item, box.checked]));
      try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Storage is optional. */ }
    };
    boxes.forEach((box) => box.addEventListener('change', update));
    update();
  }
})();
