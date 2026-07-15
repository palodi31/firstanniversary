(() => {
  const envelope = document.querySelector('#envelope');
  const letter = document.querySelector('#letter-card');
  if (envelope && letter) {
    envelope.addEventListener('click', () => {
      envelope.classList.add('is-open');
      envelope.setAttribute('aria-expanded', 'true');
      window.setTimeout(() => letter.classList.add('is-visible'), 260);
    }, { once: true });
  }

  const secretButton = document.querySelector('#secret-button');
  const secret = document.querySelector('#secret-reveal');
  if (secretButton && secret) {
    secretButton.addEventListener('click', () => {
      const isHidden = secret.hidden;
      secret.hidden = !isHidden;
      secretButton.textContent = isHidden ? '♡ told you so' : 'psst... press for a tiny secret';
    });
  }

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
