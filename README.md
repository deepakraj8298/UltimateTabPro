# 🚀 Ultimate Tab Pro

[![Mendix Version](https://img.shields.io/badge/Mendix-9.18.0+-blue.svg)](https://marketplace.mendix.com/)
[![License](https://img.shields.io/badge/License-Apache--2.0-green.svg)](https://opensource.org/licenses/Apache-2.0)
[![Version](https://img.shields.io/badge/Version-1.3.0-orange.svg)](https://github.com/)

**Ultimate Tab Pro** is the definitive, high-performance tab container for Mendix. Designed to bridge the gap between standard functionality and premium UI/UX, it offers developers an exhaustive suite of tools to build modern, data-driven, and highly performant web applications.

---

## ✨ Why Ultimate Tab Pro?

Mendix standard tabs are functional, but modern applications demand more. **Ultimate Tab Pro** provides:
*   **Visual Excellence**: 12+ pre-built, premium styles including Glassmorphism and Material Design.
*   **Data Dynamism**: Effortlessly switch between static headers and full data-driven dynamic tabs.
*   **Enterprise Performance**: Built-in intelligent lazy loading and memory management for complex forms.

---

## 🛠️ Core Features

### 🎨 Premium Aesthetics
Elevate your UI instantly with styles tailored for modern web design:
*   **Glassmorphism**: Translucent frosted-glass effects.
*   **Material Design**: Google's latest Design 3 principles.
*   **Mobile First**: Built-in Bottom Navigation bar for tablet and phone layouts.
*   **Segmented & Pills**: Perfect for interactive dashboards and fast switching.

### 🔄 Advanced Orchestration
*   **Validation Layer**: Prevent users from leaving unsaved or invalid data using `Allow Switch` expressions.
*   **Workspace Management**: Native support for tab closing (`X` buttons) with dedicated `On Close` microflow actions.
*   **Smart Loading**: Adjacent tab preloading and configurable cache size to ensure a lag-free experience.

### 🔢 Dynamic Sorting & Icons
*   **Auto-Sorting**: Control the order of data-driven tabs via numeric attributes.
*   **Rich Metadata**: Native support for dynamic icons, badges, and enabled/disabled states per tab.

---

## 📖 Documentation

A comprehensive **Master Reference Guide** is available in the repository. It covers everything from Domain Model patterns to advanced styling properties.

👉 **[Read the Full Documentation](./Docs/UltimateTabPro_Guide.md)**

---

## 🚀 Quick Start

1.  **Download**: Get the [UltimateTabPro.mpk](Widget/UltimateTabPro.mpk) from the Widget folder.
2.  **Add to Page**: Drag the widget into any Data View or Template Grid.
3.  **Configure**:
    *   Set **Tab Type** to `Static` for fixed navigation.
    *   Set **Tab Type** to `Dynamic` to map to a list of entities.
4.  **Style**: Choose your preferred identity in the **Appearance** tab.

---

## 🤝 Contributing

We believe in the power of the Mendix community. **Ultimate Tab Pro** is open-source and we welcome your input!

*   💡 **Suggest**: Propose new styles or features via Issues.
*   ✨ **Enhance**: Submit Pull Requests for optimizations or new features.

---

## ⚠️ Known Issues

*   **Mendix 9 Compatibility**: Currently, **Data Grid** and **Template Grid** widgets are not supported as child content in Mendix Studio Pro v9. We are actively working on a resolution for this in an upcoming patch.

---

## 📄 License

This project is licensed under the **Apache-2.0 License** - see the [LICENSE](LICENSE) file for details.

---
*Developed with ❤️ for the Mendix Community - v1.3.0*
