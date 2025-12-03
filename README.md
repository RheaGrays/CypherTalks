# 🔐 CipherTalk: Real-Time Encrypted Chat Simulator (Cyberpunk Edition)

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/YOUR-USERNAME/YOUR-REPO-NAME.svg?style=social)](https://github.com/YOUR-USERNAME/YOUR-REPO-NAME/stargazers)

## 🌟 Project Overview

**CipherTalk** is a client-side web application designed to simulate a real-time chat between two users ("Alice" and "Bob") while demonstrating various classic cryptographic ciphers in action. The application allows users to select a cipher and key before sending a message, which is then instantly encrypted and displayed to the recipient, the sender, and a third-party "Stranger View."

The current version serves as a **proof-of-concept** and a **cryptography learning tool**. It is built using pure HTML, CSS (with a custom **Cyberpunk theme**), and JavaScript.

## 🔑 Features

* **Dual User Simulation:** Simultaneous chat view for two users (Alice and Bob).
* **Multiple Ciphers:** Support for several classic encryption algorithms:
    * Shift (Caesar)
    * Vigenère
    * Playfair
    * Rail Fence Transposition
    * Columnar Transposition
* **Decryption Modal:** Users (and the Stranger) can click on any encrypted message to open a modal and attempt decryption using a manually entered key.
* **Real-time Stranger View:** A third, eavesdropping panel displays all communications in their encrypted form, simulating a malicious observer.
* **Cyberpunk UI:** Custom CSS theme featuring dark backgrounds and neon blue, pink, and green highlights.

## 🚀 Getting Started

Since this is a client-side application, no installation or server is required to run the simulation.

### Prerequisites

You only need a modern web browser (Chrome, Firefox, Edge, etc.).

### Installation & Usage

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git](https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git)
    ```
2.  **Navigate to the Directory:**
    ```bash
    cd CipherTalk
    ```
3.  **Run the Simulation:**
    Double-click the `index.html` file in your file explorer. It will open automatically in your default web browser.

## ⚙️ Project Structure

The project uses a standard, separated web structure:
