# 🌈 Interactive Kinetic Grid

An interactive, high-performance web experiment that reacts to your every move. Built with vanilla JavaScript and CSS3, this project features a "vibrant-only" color engine that creates a radiant light-trail effect against a minimalist black void.

---

### ✨ How it Works
The screen is filled with a dense field of geometric primitives that remain dormant until "awakened" by user interaction.

* **Hover Trigger:** Objects instantly transition to a random, high-saturation color gradient.
* **The "Vibrant" Constraint:** The logic filters out grayscale values (white, black, or gray), ensuring only "pure" hues from the RGB spectrum appear.
* **Automatic Reset:** After a brief delay (0.x seconds), objects elegantly fade back to their original black state, leaving behind a temporary kinetic trail.

### 🛠️ Technical Implementation
* **Engine:** Vanilla JavaScript / CSS3 (No external frameworks).
* **Color Logic:** Utilizes the **HSL (Hue, Saturation, Lightness)** model to cycle through the hue spectrum ($0^\circ$ to $360^\circ$) while locking saturation and lightness to prevent "muddy" tones.
* **Performance:** Optimized for high frame rates and smooth transitions, even with hundreds of active elements on screen.

### 🚀 Getting Started
1. Clone the repository.
2. Open `index.html` in any modern browser.
3. Move your mouse or touch the screen to start painting with light.

---
*Created as a study in dynamic DOM manipulation and CSS transitions.*
