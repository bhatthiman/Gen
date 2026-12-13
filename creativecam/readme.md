# Creative Studio Pro

https://bhatthiman.github.io/Gen/creativecam/

**Creative Studio Pro** is a hobby project with HTML5/JavaScript mobile camera and post-processing studio built for real-time computational photography and deterministic video rendering. Designed with a compact dark glassmorphic HUD that keeps over 85% of the viewfinder clear, it operates 100% offline in modern browsers.

---

## Key Capabilities

* **Dual Workspaces (`Live` & `Post`):** Capture computational photos and videos directly from rear device lenses, or import existing photos and videos for offline post-production.
* **Gallery-Safe Standard MP4 Exporter:** Includes a built-in ISO-BMFF MP4 muxer (`StandardMP4Muxer`) paired with the WebCodecs H.264 `VideoEncoder` (with automatic `MediaRecorder` fallback) to produce standard, non-fragmented `.mp4` files compatible with native mobile galleries.
* **Full-Resolution Photo Export:** Renders Burst, Spin, and Stroboscopic composites at full sensor/source resolution with PNG or adjustable-quality JPEG download.
* **Tap-to-Set Focal & Pivot Reticle:** Tap anywhere on the canvas to reposition the focal point (Zoom, Burst) or rotation axis (Spin); double-tap to re-center.

---

## Top Navigation & Status HUD

* **Workspace Switcher (`Live` / `Post`):** Toggles between live camera capture and offline media editing.
* **Status Badge:** Displays active zoom magnification, input-to-output resolution mapping (`In → Out`), and lossless crop indicators (green indicates lossless optical/sensor crop; amber indicates digital upscaling).
* **Rear Lens Selector (Live Mode):** Enumerates available rear cameras (e.g., ultra-wide, wide, telephoto) for quick lens switching.
* **Effect Mode Tabs:** `Zoom`, `Burst`, `Spin`, `Strobo`, and `Echo`.
* **Bottom Dock Collapse (`▾` / `▴`):** Minimizes parameter controls to maximize canvas visibility while keeping primary action buttons accessible.

---

## Creative Modes & Parameters

### 1. Zoom (Smooth Optical/Digital Ramp & 3-Lens Stitch)
Creates smooth, keyframed zoom animations with selectable easing curves and loop behaviors.

* **Live Zoom (Video):**
  * **Start / End (`1.0x–8.0x`) & Swap (`⇄`):** Sets initial and target zoom levels.
  * **Sec:** Duration of a single zoom leg.
  * **Curve:** `Linear`, `Optical / Log` (perceptually uniform speed), `Ease In-Out`, or `Fast Start → Settle`.
  * **Loop Mode:** `One-Way` or `Cycle` (zooms in, holds at peak for `Peak Hold (s)`, and returns for `1–5` cycles).
  * **Out Res:** `720p`, `1080p`, or `Max`.
  * **Manual Zoom Slider:** Scrubs zoom level in real time when not playing a programmed ramp.
* **Post Zoom (Photo or Video):**
  * Supports all Live Zoom parameters plus **In(s) / Out(s)** trim points, **30fps / 60fps** selection, tap-to-set zoom target, and **Export MP4**.
  * **3-Lens Stitch Drawer (`3-Lens`):** Combines separate `0.5x`, `1x`, and `3x` photos or videos into a seamless continuous zoom transition. Includes **Align Target**, **Onion-Skin** overlay, **Offset X/Y**, **Scale** calibration, and **Xfade%** crossfade blending.

---

### 2. Burst (Radial Zoom Blur)
Simulates classic "zoom burst" long-exposure photography by stacking progressively scaled frames around a tap-selected focal point.

* **Factor (`1.05–3.5`):** Maximum zoom magnification across the streak.
* **Steps (`4–128`):** Number of blended exposure steps (higher = smoother light streaks).
* **Hold (`0%–50%`):** Blends the crisp, unblurred base frame back on top so the main subject stays sharp.
* **Direction (`In` / `Out` / `Both`):** Controls whether streaks radiate inward, outward, or symmetrically in both directions.
* **Focal (`Center` or Tap Canvas):** Sets the vanishing point of the radial blur.
* **Post-Only Controls:** `Contr` (contrast boost `-40` to `+60`) and `Vign%` (radial edge darkening `0%–80%`).

---

### 3. Spin (Rotational Motion Blur & Video)
Rotates frames around an arbitrary tap-selected pivot point with automatic edge overscan calculation so corners never clip to black.

* **Engine:**
  * `GPU (1f)`: Synthesizes rotational streaks instantaneously from a single still frame.
  * `Live (Multi)` / `Video (Multi)`: Captures or samples multiple real frames over time (`Sec` in Live; `In(s)–Out(s)` in Post) while rotating, blending real subject motion with rotational blur.
* **Angle° (`5°–360°`):** Total angular sweep.
* **Frames (`4–120`):** Number of rotational exposure steps.
* **Hold (`0%–50%`):** Anchors the unrotated frame on top to preserve subject sharpness.
* **Direction (`CW` / `CCW` / `Both`):** Clockwise, counter-clockwise, or symmetric bidirectional spin.
* **Post Output (`Out`):** Export as a full-resolution still **Photo** (`PNG`/`JPEG`) or an animated **Video** (`MP4`).

---

### 4. Strobo (Stroboscopic Multi-Exposure Composite)
Freezes multiple stages of a moving subject into a single still photograph.

* **Blend Modes:**
  * `Smart Diff` / `Smart`: Compares each frame against a reference background plate (`BG`) to isolate and layer only the moving subject.
  * `Lighten`: Keeps the brightest pixels across shots (ideal for bright subjects or light trails on dark backgrounds; does not require a `BG` plate).
  * `Darken`: Keeps the darkest pixels across shots (ideal for dark silhouettes against a bright sky).
* **Mask Tuning (for `Smart Diff`):**
  * **Thresh (`8–80`):** Color/luma difference sensitivity. Lower values detect subtle subjects; higher values ignore shadows and sensor noise.
  * **Dilate (`0–6`):** Expands the subject cutout mask outward to prevent thin limbs or edges from clipping.
  * **Feather / Feath (`0–8`):** Softens cutout edges for natural blending.
* **Live Strobo Workflow:**
  1. Frame the empty scene (keep the camera steady) and tap **1. Set BG** (`BG Ready` turns green).
  2. Set **Shots** (`2–16`) and **Int (s)** (`0.15–3.0s` interval between flashes).
  3. Tap **2. Shoot** while the subject moves across the frame.
* **Post Strobo Workflow (Video Input):**
  1. Load a video (`+ Video`) and lock a background plate using **Set BG** (at an empty frame) or **Auto-Median** (averages 5 frames across the clip).
  2. Use automatic even spacing (`Shots`, `Auto` badge) or scrub the timeline and tap **+ Pin** at exact poses (`Clr` resets pins).
  3. Adjust **Ramp (`0%–80%`)** to fade earlier clones into a solid final pose, then tap **Preview** and **Save**.

---

### 5. Echo (Motion Trails & Ghosting)
Accumulates live camera or video frames over time to create dreamlike motion trails and light echoes.

* **Trail (`0.10–0.98`):** Persistence of previous frames (higher values produce longer, slower-fading trails).
* **Blend:** `Normal` (`source-over`), `Lighten`, `Screen`, or `Darken`.
* **Skip (`1–4`, Post Only):** Processes every $N$-th frame for stepped, rhythmic echo trails.
* **Out Res:** `720p`, `1080p`, or `Max` (exports to `.mp4`).

---

## Architecture Overview

* **Single-File Structure:** All CSS, UI markup, image-processing kernels, and MP4 muxing logic reside in `index.html` with no external libraries or network requests.
* **Image Processing Pipeline:** Uses offscreen HTML5 `<canvas>` buffers with box-blurred 320px difference masks (`boxBlurRGBA`, `processMask`) for fast mobile segmentation, and full-resolution `drawImage` compositing for final exports.
* **Video Encoding Pipeline:** Encodes H.264 frames via WebCodecs (`avc1.640028` / `avc1.4d0028` / `avc1.42001f`) and builds standard `ftyp` + `mdat` + `moov` atom structures in `StandardMP4Muxer`.

Prepared with GoogleGemini , by Himanshu Bhatt 
