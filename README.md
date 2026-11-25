# 🎂 Comic Scrapbook Birthday Website (Enhanced Scroll & Flanking Streams Edition)

A responsive, single-page birthday scrapbook website inspired by a warm, nostalgic comic-scrapbook aesthetic on a soft sky-blue background (`#CFE3F5`).

Snoopy is completely replaced with **Bobi the Cozy Capybara** — an original mascot with custom inline SVGs featuring a mini party hat, heart balloons, party horn, and waving celebration animations.

---

## 📸 Left & Right Flanking Photo Streams (Revealed on Scroll)

As you scroll through the scrapbook on desktop or wide screens, **8 additional floating Polaroid memories** peel and slide in from the left and right margins of the page!

| Stream | Polaroid Title | Position & Theme |
|---|---|---|
| **Left #1** | *Road trip laughs 🚗* | Near Hero / Opening Card • Yellow washi tape & pin |
| **Left #2** | *Cozy coffee stop ☕* | Near Date Section • Blue washi tape & cafe sticker |
| **Left #3** | *Beach sunset picnic 🏖️* | Near Reasons 4–7 • Pink washi tape & pushpin |
| **Left #4** | *Golden hour glow 🌅* | Near Gallery & Cake • Yellow washi tape & sparkle |
| **Right #1** | *Laugh attack moment 🤣* | Near Hero / Letter • Pink washi tape & balloon |
| **Right #2** | *Favorite book nook 📚* | Near Date / Reasons 1–3 • Yellow washi tape & pin |
| **Right #3** | *Concert under the stars 🎸*| Near Reasons 7–10 • Blue washi tape & music sticker |
| **Right #4** | *Midnight birthday pizza 🍕*| Near Celebration & Cake • Pink washi tape & pushpin |

- **Bouncy Spring Entrances:** Left photos slide in from `translateX(-80px)` and right photos slide in from `translateX(80px)` with gentle paper tilts (`-4.5deg` to `+5deg`).
- **Interactive Parallax Float:** As you scroll, the flanking photos gently drift at independent depths, mimicking photos pinned to a real craft board.
- **Click-to-Upload On ANY Frame:** Just like the central photos, you can click or drag & drop real photos onto **any** of the 8 side Polaroids to preview your favorite memories immediately without code!
- **Mobile Friendly:** On screens narrower than 1080px, the side streams tuck away smoothly so mobile devices keep the clean, focused vertical zine column without any awkward horizontal scrollbars.

---

## ✨ Dynamic Scroll Animations & Tactile Effects

1. **Top Scrapbook Ribbon & Animated Capybara Runner**:
   - A stitched vintage ribbon runs across the very top of your screen.
   - As you scroll down, a mini Bobi mascot runs across the ribbon, tracking your progress and updating milestone badges (`Start ✨` ➔ `Letter 💌` ➔ `July 19 🗓️` ➔ `Top 10 ⭐` ➔ `Photos 📸` ➔ `Cake! 🎂`).

2. **Tactile Scrapbook Paper Entrance (Spring Landing)**:
   - Each scrapbook card glides in with a natural slight paper tilt (`-1.5deg` to `+3.5deg`) using organic spring curves (`cubic-bezier(0.18, 0.89, 0.32, 1.25)`).

3. **Washi Tape Snap-Down Animation**:
   - Corner and header washi tape strips animate from elevated angles and snap firmly down into place as each section enters the screen.

4. **Rubber Stamp Slam**:
   - The postal airmail stamp in the Personal Letter card features a slam-down rubber bounce with ink imprint physics.

5. **Polaroid Pin Drop**:
   - The pushpin on the hero photo frame drops down from above and settles with a realistic pin bounce.

6. **Staggered Cascading Reveals**:
   - **Top 10 Reasons List:** As you scroll to Section 4, each of the 10 reason rows glides in one-by-one from the left with sequenced delays.
   - **Photo Vault Grid:** The 4 central Polaroid snapshots peel and flutter into position sequentially.

7. **Celebration Pop-Up & Interactive Candle**:
   - When scrolling to the closing card, the multi-tier birthday cake pops up, the candle flame flickers, and Bobi waves cheerfully in celebration! Tap the cake to blow out the candle flame and trigger a confetti blast!

---

## 🎨 Visual Style & Palette

| Element | Color Code | Description |
|---|---|---|
| **Outer Background** | `#CFE3F5` | Soft pastel sky blue with SVG paper grain & dot grid texture |
| **Main Cards** | `#F7F3EA` & `#FAF7F0` | Warm cream / off-white paper cards with subtle ruled lines |
| **Pastel Accents** | `#FFF6D6` | Pale buttercup yellow for washi tapes, tags, and banners |
| **Secondary Accents** | `#8FA8C8` | Muted slate blue for postal stamps, icons, and frames |
| **Highlight Pop** | `#E05A47` | Soft blush red for small heart badges, dates, and cake strawberries |
| **Ink & Text** | `#2B2825` & `#4A4641` | Soft charcoal ink with high contrast for comfortable reading |

### Typography
- **Headings & Dates:** *Patrick Hand* & *Caveat* (expressive, friendly handwritten comic style)
- **Body Text:** *Quicksand* (clean, legible, rounded modern sans-serif)
- **Captions & Stamps:** *Courier Prime* (nostalgic vintage typewriter aesthetic)

---

## 🛠️ How to Customize

### Option A: Use the Built-in Quick Customizer
1. Open `index.html` in any web browser.
2. Click the **"Customize Guide"** button in the top right floating bar.
3. Type the birthday person's name, birth month, day, year, and sender signature.
4. Click **"Apply Changes Instantly"** to see the entire page update live with confetti!

### Option B: Upload Real Photos Instantly (No Coding Required!)
- **Click ANY photo frame** on the page (Hero photo, Reason 01–10 slots, Gallery Polaroids, or any of the 8 Left & Right Flanking Polaroids).
- Select any JPG, PNG, or WebP photo from your computer or drag and drop onto the frame.
- It will preview immediately fitted into the scrapbook frame!

### Option C: Edit Directly in HTML / CSS
- Open `index.html` in your text editor.
- Search for `data-custom="recipient-name"` to replace `ALEX`.
- In Section 2 (`<div class="letter-text-content">`), edit the three paragraphs to your own personal birthday message.
- Search for `side-caption` to customize the titles on the side polaroids.
