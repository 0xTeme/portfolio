# 0xTeme — Portfolio

Tiling-window-manager (TWM) inspired personal portfolio built with Next.js 15, Tailwind CSS v4, TypeScript, and Motion.

**Live:** [temesgen-melaku.vercel.app](https://temesgen-melaku.vercel.app)

![Portfolio Dark Preview](docs/preview-dark.png)

## Features

- **4 Dual-Mode Terminal Palettes:** Everforest, Gruvbox, Miasma, and Kanagawa — each with dedicated Dark and Light variants (`[t]` cycles palettes, `[m]` toggles dark/light).
- **Keyboard-Navigable Workspace:** `[1]`–`[4]` jumps between panes with scroll-synced focus tracking.
- **Floating Mail Composer:** Press `[c]` to compose messages with topic-based routing between personal and `@Code-Geez` inquiries.
- **Interactive Canvas & Architecture Diagram:** Subtle cursor-reactive entity node graph and an expandable threat-investigation pipeline diagram.
- **Reproducible Dev Environment:** Includes a `flake.nix` dev shell for NixOS/Linux.

<details>
<summary>Light Mode &amp; Floating Composer Preview</summary>

![Portfolio Light & Composer Preview](docs/preview-light.png)

</details>

## Run Locally

~~~bash
git clone git@github.com:0xTeme/portfolio.git
cd portfolio
nix develop   # or use Node.js 22+
npm install
npm run dev
~~~

## Links

- **GitHub:** [@0xTeme](https://github.com/0xTeme)
- **Organization:** [@Code-Geez](https://github.com/Code-Geez)
