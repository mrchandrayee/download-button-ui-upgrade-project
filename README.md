# Download Button UI Upgrade — Runnable Project

Recreation of the uploaded **“DOWNLOAD BUTTON UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Button UI
- White rounded panel with dark navy “BASIC BUTTON UI” label.
- White outlined Download button with blue download icon.
- Percentage appears as the download progresses.
- Button fills with blue progress from left to right.
- Completion state turns green and displays “Downloaded” with a checkmark.

### Premium Button UI
- White / very light lavender panel with purple “PREMIUM BUTTON UI” label.
- Circular purple Download button with download icon.
- Outer light-grey progress track and purple progress ring.
- Live percentage pill below the circle.
- Ring fills clockwise as progress advances.
- At 100%, download icon changes to a white checkmark.

## Functional behavior
- Basic and Premium buttons run independently.
- Each click starts a 2.6-second simulated download.
- Basic button shows percentage and a left-to-right fill.
- Premium button updates SVG circle stroke offset and percentage.
- Both show their final completed state.
- The demo does not download a real file; it demonstrates the UI animation.

## Readable source code transcribed from the video

### HTML (visible premium download section)

```html
<div class="premium-download-wrap">
  <svg class="premium-progress-ring" viewBox="0 0 180 180">
    <circle class="premium-progress-track"
      cx="90" cy="90" r="76"></circle>
    <circle class="premium-progress-circle"
      id="premiumProgressCircle"
      cx="90" cy="90" r="76"></circle>
  </svg>
  <div class="premium-progress-counter"
    id="premiumProgressCounter">0%</div>
  <button class="download-btn premium-download-btn"
    id="premiumDownloadBtn">
    <svg class="premium-download-icon"
      viewBox="0 0 24 24"></svg>
    <span class="premium-btn-text">Download</span>
    <svg class="premium-check-icon"
      viewBox="0 0 24 24"></svg>
  </button>
</div>
```

### CSS (legible on-screen portions)

```css
.premium-download-wrap {
  width: 180px;
  height: 180px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.premium-progress-circle {
  fill: none;
  stroke: #7438e8;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: 477.52;
  stroke-dashoffset: 477.52;
  transform: rotate(-90deg);
  transform-origin: 50% 50%;
  transition: stroke-dashoffset .1s linear;
}

.premium-download-btn {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  box-shadow: 0 10px 24px rgba(103, 48, 218, .3),
    inset 0 1px 2px rgba(255, 255, 255, .25);
}
```

### JavaScript (visible progress update)

```js
const offset = premiumCircumference -
  (value / 100) * premiumCircumference;
premiumProgressCircle.style.strokeDashoffset = offset;
premiumProgressCounter.textContent = value + "%";
```

The video code panel also shows the class names and final completed-button dimensions. Readable source fragments are preserved above; remaining HTML/CSS/JS is reconstructed to make the demo fully runnable. This is not a byte-for-byte extraction of the creator's complete original source.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
download-button-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
