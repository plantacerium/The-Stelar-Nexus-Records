# 🧬 Plantacerium | 5D Galactic Observatory & Stellar Nexus

![Museum Art Gallery Stellar Plantacerium](./assets/Museum_Art_Gallery_Stelar_Plantacerium_Skybox.JPG)

**Plantacerium** is an interactive WebGL 5D galactic observatory and deep-consciousness probe mapping all **47 repositories** of the `plantacerium` ecosystem across 4 logarithmic spiral arms, anchored by a dual-polarity massive gravity star singularity and interactive 12-strand DNA monuments.

## ✨ Features

- **Galactic Observatory Scale (JWST Deep Field + 120,000 GPU Stars)**
  - Seamless 360° equirectangular deep-field sky dome (`assets/sky_jwst_deep_field.png`), 22 volumetric parallax nebula layers (`assets/nebula_5d_clouds.png`), 10,000 distant halo stars, and a **120,000-star GPU spiral galaxy** with differential Keplerian rotation and hexagonal JWST diffraction spikes.
  - Rendered with Three.js `EffectComposer` + `UnrealBloomPass` + `OutputPass` and `logarithmicDepthBuffer: true` for smooth travel from galactic macro-scale down to DNA sub-structures.

- **Dual-Polarity Gravity Star & Counter-Rotating Vortices (`CORE 5D`)**
  - Switch smoothly between two luminous starlight meditator polarities via the HUD toggle (**`♂ MEDITADOR` / `♀ MEDITADORA`**) or inside the core inspector:
    - **Meditador Estelar · Núcleo Titán** (`assets/meditator_male_5d.png`, `432 Hz`) — strong, well-proportioned athletic cosmic meditator.
    - **Meditadora Guerrera · Núcleo Valkiria** (`assets/meditator_female_5d.png`, `528 Hz`) — sculptural cosmic warrior meditator with starlight diadem, pauldrons, and energy bracers.
  - Surrounded by a **Massive Gravity Star Corona**, **relativistic accretion disk** (clockwise), **counter-rotating spiral vortex disk** (counter-clockwise), **two sets of 3D helical vortex ribbons** spinning in opposite directions, **3 triaxial gyroscopic rings**, dual **Einstein gravitational lensing rings**, **2,400 GPU counter-rotating vortex particles**, **7 chakra rings**, **twin polar quasar jets**, a **spacetime curvature metric grid**, and a real-time stereographically projected **5D Penteract** (32 vertices, 80 edges rotating across 6 planes).

- **47 Repositories · 4 Galactic Arms · 12-Strand Interactive DNA**
  - All 47 repositories distributed across 4 logarithmic spiral arms:
    1. **Brazo Consciencia & Lenguaje** (12 systems)
    2. **Brazo Silice & Agentes IA** (12 systems)
    3. **Brazo Cronos & Conocimiento** (12 systems)
    4. **Brazo Luminamics & Biósfera Sónica** (11 systems)
  - Each repository materializes as a **12-strand DNA monument** (2 inner golden-white strands, 4 mid-shell spectral strands, 6 outer crystalline strands) with **5 clickable vertical Activation Zones (`Z1`–`Z5`)**:
    - `Z1 · NÚCLEO & ARQUITECTURA`
    - `Z2 · CAPACIDADES ACTIVAS`
    - `Z3 · RESONANCIA 5D & DOMINIO`
    - `Z4 · SINAPSIS & ECOSISTEMA` (direct *Warp* jumps to connected sibling repos)
    - `Z5 · TELEMETRÍA & ORIGEN`

- **5D Dynamics, Warp Jumps & Procedural Web Audio**
  - Real-time **4D Phase (`W`)** (with *Auto-Drift*) and **5D Fold (`Ψ`)** controls folding all 120,000 stars, 47 systems, nebulae, and curved **5D synaptic wormhole bridges** in unison via a deterministic Calabi-Yau hyper-toroidal projection.
  - **Hyperspace Warp Jumps** with FOV surge and radial star-streaks, **Guided Cosmic Tour** (`Space`), searchable **47-system Archive Drawer**, keyboard shortcuts (`1–5` for DNA zones, `Space` for Tour, `Esc` for Galactic view), and a zero-dependency **Web Audio API 5D synthesizer** (`AUDIO: LIVE`).

## 🗂️ Project Structure

```text
├── index.html                  # Observatory entry point, importmap & Holo-Glass HUD
├── assets/
│   ├── sky_jwst_deep_field.png # Equirectangular JWST deep-field sky dome
│   ├── meditator_male_5d.png   # Male Titan cosmic meditator texture
│   ├── meditator_female_5d.png # Female Warrior cosmic meditator texture
│   ├── nebula_5d_clouds.png    # Volumetric parallax nebula cloud texture
│   └── ...                     # Original fallback & gallery assets
└── js/
    ├── main.js                 # WebGL2 engine, Bloom composer, Warp Jump & raycasting
    ├── data/repos.js           # 47-repo static catalog, 4 arms, Z1–Z5 & 5D fold math
    ├── shaders/cosmicShaders.js# 11 custom GLSL shaders (stars, DNA-12, corona, vortices)
    ├── scene/
    │   ├── galaxyBuilder.js    # Spiral galaxy, dual meditators, vortices & 5D Penteract
    │   ├── dna12Builder.js     # Shared 12-strand DNA geometry, LOD & 5-zone ActivationRig
    │   └── synapticWeb.js      # Curved 5D wormhole bridges between sibling repos
    ├── audio/cosmicAudio.js    # Procedural Web Audio API 5D drone, warp & zone chimes
    └── ui/hudController.js     # Telemetry bar, 5D deck, DNA inspector & archive drawer
```

## 🛠️ Setup & Usage

Because ES modules and WebGL textures require HTTP origin serving:

```bash
npx serve
```

Then open the served local URL (e.g., `http://localhost:3000/`) in a modern WebGL2 browser, or use the **Live Server** extension in VS Code.

> **Windows Note:** Avoid `python -m http.server` if the Windows Registry maps `.js` to `text/plain`, as Chromium enforces strict `application/javascript` MIME checking for `<script type="module">`.

## ⚡ Support

<div align="center">

**Made with ❤️ and ☕ by Plantacerium**

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/plantacerium)

⭐ **Star us on GitHub** ⭐

</div>

---

*Museum Stellar Plantacerium 5D Sun System.*
