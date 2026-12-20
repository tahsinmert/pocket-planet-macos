<div align="center">

# Pocket Planet for macOS

**A standalone, hardware-accelerated macOS desktop app for [Pocket Planet](https://pocket-planet-luma-7c96.tahsinmert-mutlu.chatgpt.site/).**

[[https://img.shields.io/badge/platform-macOS%20(Apple%20Silicon%20%26%20Intel]-0b1426?logo=apple&logoColor=white)](https://github.com/tahsinmert/pocket-planet-macos/releases)
[[https://img.shields.io/badge/Electron-35-47848F?logo=electron&logoColor=white]](https://www.electronjs.org/)
[[https://img.shields.io/badge/WebGL%202-Metal%20%2F%20ANGLE-f58e36]](https://www.khronos.org/webgl/)
[[https://github.com/tahsinmert/pocket-planet-macos/actions/workflows/build-dmg.yml/badge.svg]](https://github.com/tahsinmert/pocket-planet-macos/actions/workflows/build-dmg.yml)

[Download Latest Release](https://github.com/tahsinmert/pocket-planet-macos/releases/latest) · [Report an Issue](https://github.com/tahsinmert/pocket-planet-macos/issues) · [Türkçe](#-türkçe)

</div>

---

## Overview

**Pocket Planet for macOS** packages the live **Pocket Planet** web app (`https://pocket-planet-luma-7c96.tahsinmert-mutlu.chatgpt.site/`) into a native standalone desktop window powered by Electron. It is pre-configured for **WebGL 2 hardware acceleration** via Metal/ANGLE and persistent local storage, distributed as a universal **`.dmg`** installer with a custom drag-to-Applications setup screen (`540×380`, Retina-ready).

## Features

- **Hardware-Accelerated WebGL 2** — Launches with `--use-angle=metal`, `--ignore-gpu-blocklist`, `--enable-webgl`, and `--enable-gpu-rasterization` for smooth 3D rendering on macOS.
- **Persistent Local Saves** — `localStorage`, `IndexedDB`, and `CacheStorage` are stored automatically in a dedicated `persist:pocket-planet` partition under `~/Library/Application Support/Pocket Planet/`.
- **Built-in Utilities** — Access **File → Open Save Data Folder** to back up your data and **File → Check WebGL Support** to verify your GPU renderer and stored key count.
- **Custom DMG Installer Screen** — Includes a branded drag-to-Applications background (`assets/dmg-background.png` and `@2x` Retina variant).
- **Universal Binary** — Built for both **Apple Silicon (`arm64`)** and **Intel (`x64`)** Macs.

## Installation (End Users)

1. Download **`Pocket-Planet.dmg`** from the [Releases](https://github.com/tahsinmert/pocket-planet-macos/releases/latest) page.
2. Open **`Pocket-Planet.dmg`** and drag **Pocket Planet** into the **Applications** folder.
3. Launch **Pocket Planet** from Applications.

> **Requirements:** macOS (Apple Silicon or Intel), GPU with WebGL 2 support, and an active internet connection (loads the live web app).

### First Launch & Gatekeeper Note

Because this release is not signed or notarized with an Apple Developer ID certificate ($99/year), macOS Gatekeeper may display an unidentified developer warning on first launch. To open the app:

1. Right-click **Pocket Planet.app** inside **Applications**.
2. Select **Open**, then click **Open** again in the confirmation dialog.

*(Maintainers can enable silent installation by adding `CSC_LINK` and `CSC_KEY_PASSWORD` secrets and notarization credentials for code signing.)*

## Building the DMG

### Option 1: Automated Cloud Build (GitHub Actions)

1. Push this repository (including `.github/workflows/build-dmg.yml`) to GitHub.
2. Go to **Actions → Build macOS DMG → Run workflow**, or push a version tag (e.g., `git tag v1.0.0 && git push origin v1.0.0`).
3. Download **`Pocket-Planet.dmg`** from the workflow **Artifacts** or the auto-published **Releases** page.

### Option 2: Build Locally on macOS

Requires **Node.js 18+**.

```bash
chmod +x build-dmg.sh && ./build-dmg.sh
