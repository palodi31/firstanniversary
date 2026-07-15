# Our First Anniversary

A static, responsive anniversary site made for GitHub Pages. It has a scorecard home screen and four small interactive experiences: a message, snapshot album, reminders, and date-night checklist.

## Deploy to GitHub Pages

1. Push these files to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, then select your production branch and the **/(root)** folder.
4. Save. GitHub will publish `index.html` without a build step.

## Personalise it

- Edit the love letter directly in `message.html`.
- Replace the sample snapshot titles and captions in `snapshots.html`. Each card is a self-contained button.
- Change any sticky-note text in `reminders.html`.
- Make the date plan yours in `checklist.html`. The checkmarks are saved in the visitor's browser.

To use real photos in the snapshot album, add them under an `images/` folder, then replace a card's colored placeholder styling with an image or add an `<img>` inside the button. Keep images reasonably compressed for a fast phone experience.
