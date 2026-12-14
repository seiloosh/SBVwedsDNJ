# Lagna Patrika invitation

An interactive invitation for the Lagna Patrika of Bhaswanth and Deepthi.
It is a plain website (HTML, CSS and JavaScript), so it runs on GitHub Pages with no build step.

## Put it online (GitHub Pages)

1. Sign in at github.com and create a new repository, for example `lagna-patrika`. Set it to **Public**.
2. Open the repository, choose **Add file > Upload files**, and drag in everything from this folder:
   `index.html`, `style.css`, `script.js`, `config.js`, `README.md`, the `images` folder and the `reveal` folder.
   Click **Commit changes**.
3. Go to **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute the page is live at `https://YOUR-USERNAME.github.io/lagna-patrika/`. Share that link.

## Two small settings to finish

- **Link preview picture.** Open `index.html`, find the line with `og:image`, and replace `YOUR-USERNAME` and `YOUR-REPO` with your own. WhatsApp then shows the invitation art when the link is shared.
- **Share link.** In `config.js`, paste the same address into `shareUrl`. "Copy link" then always gives guests the right address.

## Change the details

Everything you are likely to change is in `config.js`: names, event date and time, venue, WhatsApp number, phone numbers and the reveal time.

The "Add to Google Calendar" buttons follow `config.js` by themselves, so a new date or time needs no other change.

The petal counter under "Shower rose petals" counts the petals each guest has showered. It is saved on that guest's own phone, so it is not a total across everyone.

For the map button, open the exact place in Google Maps, tap Share, and paste that link into `mapUrl` in `config.js`. There is more than one Sri Nagar Colony in Hyderabad, so the search link may land on the wrong one.

## How the reveal works

The invitation does not show the wedding date. On the day, a guest taps the wax seal.

- Before **11:00 AM on 30 December (India time)** the seal only wiggles and teases. From one day before, it also counts down.
- From 11:00 AM the seal glows. Tapping it opens the reveal: a curtain, "Time to reveal the Bride and Groom", two flip cards, a photo strip, and the save-the-date card with calendar buttons.

The reveal time is `revealAt` in `config.js`. The names, photos and wedding date live only in the `reveal` folder. They are not loaded until the seal is tapped after the reveal time.

### Keeping it a true secret

The time check runs in the guest's browser, and a public GitHub site can be read by anyone who knows where to look. If the folder is online, a determined person could find the photos and the date before 11 AM.

For a real surprise, **do not upload the `reveal` folder until the morning of 30 December.** The invitation works without it. If a guest taps the seal before the folder is there, they see "The reveal is being prepared. Please try again in a moment."

On the morning: open the repository, choose **Add file > Upload files**, drag in the `reveal` folder, and commit. It goes live in about a minute.

### Test the reveal before the day

Add `#reveal-preview` to the end of your link, for example `https://YOUR-USERNAME.github.io/lagna-patrika/#reveal-preview`. The seal then opens straight away. This only works if the `reveal` folder is uploaded, and anyone who knows the trick can use it, so test on your own computer and keep the folder offline until the day.

To test on your computer, double-clicking `index.html` is not enough because browsers block some files. Open a terminal in this folder and run `python3 -m http.server 8000`, then visit `http://localhost:8000`.

## Privacy

A public page can be opened by anyone with the link. This one shows your home address and phone numbers, and it asks search engines not to list it. Share the link only with people you trust, and consider switching the repository off (Settings > Pages > Unpublish) after the event.

The photos have had their location data removed.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `style.css` | Colours, layout and animation |
| `script.js` | Gate, rose petals, countdown, seal, RSVP, sharing, reveal |
| `config.js` | Your details |
| `images/invite.jpg` | The illustration on the invitation |
| `reveal/` | Names, photos and the wedding date. Upload on the day |

Before sharing, ask an elder in the family to read the wording once.
