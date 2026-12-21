# Sage Haven — real-estate front-end demo
Static HTML/CSS/JS. Open with VS Code Live Server (internet needed for Three.js r128 from cdnjs and Google Fonts).

Pages: `index.html`, `pages/houses.html`, `pages/house-detail.html?id=h1..h6`, `pages/about.html`, `pages/contact.html`.

## 3D model
The viewer is real WebGL (Three.js): a procedural house with drag-rotate, wheel/pinch zoom, left/right/reset buttons, front/side/back/top views, material/colour swatches and a Virtual Tour (cutaway of rooms). No GLB files are bundled.
To use your own model: put `my-house.glb` in `assets/models/` and add `glb:"my-house.glb"` to a house in `js/houses.js` (GLTFLoader loads from jsDelivr).
To work offline, download `three.min.js` (r128) to `assets/` and change the script tag in `pages/house-detail.html`.

## Data & limits
- Houses live in `js/houses.js`; images are generated SVG placeholders — replace with photos in `assets/images/`.
- Bookings are validated and stored only in LocalStorage (`sh_bookings`); nothing is sent to a server.
- The map is an illustration plus a Google Maps link.
