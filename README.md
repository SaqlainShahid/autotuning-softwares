# Software Hub | Prinze Tuner ECU Web Apps Portal

![Software Hub Banner](/public/assets/products/nissan-system.png)

A modern, high-performance web portal built with **React 18**, **Vite**, and **HTML5 Canvas** for **Prinze Tuner** — providing a centralized landing experience for specialized automotive ECU (Engine Control Unit) software web tools.

---

## 🌟 Key Features

* **Centralized ECU Software Suite**: Showcase and launch access to 6 specialized automotive web applications:
  * 🚗 **Mitsubishi IMMO OFF**: Immobilizer bypass workflow for Mitsubishi Denso/Melco ECUs.
  * 🚘 **Nissan IMMO OFF**: Immobilizer bypass workflow for Nissan ECUs.
  * 🛠️ **Toyota Delphi System OFF**: Delphi ECU utility with IMMO + DTC operations.
  * ⚡ **Nissan DTC System OFF**: Targeted Diagnostic Trouble Code suppression and quick patch export.
  * ⚙️ **Kia Hyundai System OFF**: System-level ECU patching suite for KIA/Hyundai.
  * 🔓 **Dodge File Unlock**: File unlock landing utility.
* **Procedural 2D Hexagon Background**: High-FPS interactive canvas animation rendered using pure math (`requestAnimationFrame`, sine wave pulse propagation, and dynamic DPR display scaling).
* **Zero-Dependency Client Router**: Custom SPA navigation hook built on top of the native HTML5 History API (`window.history.pushState`).
* **Floating Glassmorphic Support Card**: Multi-platform direct support integration (WhatsApp, Email, Telegram, TikTok, Web).
* **Responsive Dark Aesthetics**: Dark-mode styling (`#030308`) with cyan glow accents (`#00f2ff`), CSS Grid layouts, glassmorphism cards, and mobile-first design reflowing.

---

## 🛠️ Tech Stack

* **Frontend Library**: [React 18](https://react.dev/)
* **Build Tool & Dev Server**: [Vite 5](https://vitejs.dev/)
* **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
* **Graphics API**: HTML5 Canvas 2D Context API
* **Styling**: Vanilla CSS3 (Custom CSS Properties, CSS Grid, Flexbox, Glassmorphism)
* **Server Routing Config**: Apache `.htaccess`

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v16+ recommended) and `npm` installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/SaqlainShahid/autotuning-softwares.git
   cd autotuning-softwares
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

---

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 📂 Project Structure

```
.
├── public/
│   ├── assets/
│   │   └── products/           # ECU software image assets
│   ├── downloads/              # Downloadable software utility zips
│   ├── .htaccess               # Apache SPA URL rewrite configuration
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ContactCard.jsx     # Floating social support widget
│   │   ├── HexagonBackground.jsx# HTML5 Canvas background renderer
│   │   └── UnderDevelopmentPage.jsx # Coming soon splash page view
│   ├── styles/
│   │   └── contact-card.css    # Support widget styles
│   ├── App.jsx                 # Main application & router hook
│   ├── main.jsx                # React DOM root entry point
│   └── styles.css              # Global dark theme styles
├── index.html
├── package.json
└── vite.config.js
```

---

## 📞 Support & Contact

* **WhatsApp**: [+966590707424](https://wa.me/966590707424)
* **Email**: [prinze902@gmail.com](mailto:prinze902@gmail.com)
* **Telegram**: [@Prinzetuner](https://t.me/Prinzetuner)
* **TikTok**: [@Prinzetuner](https://www.tiktok.com/@Prinzetuner)
* **Website**: [prinzetuner.com](https://prinzetuner.com)

---

## 📄 License

This repository is maintained for Prinze Tuner. All rights reserved.
