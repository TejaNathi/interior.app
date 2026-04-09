# 🏠 Interior Design Engine (2D → 3D Visualization)

An interactive interior design application that allows users to draw layouts in 2D and instantly visualize them in 3D.

This project combines **Pixi.js (2D engine)** and **Three.js (3D engine)** with custom-built classes and geometry logic to create a seamless design workflow.

---

## 📌 Overview

This application enables users to design interior spaces by:

* Drawing walls and layouts in 2D
* Converting them into 3D structures in real time
* Interacting with both representations seamlessly

It focuses on building a **foundation for a full interior design system**, similar to CAD tools and home planners.

---

## 🧠 Core Idea

The system bridges:

```plaintext
2D Sketch (Pixi.js)  →  Geometry Processing  →  3D Visualization (Three.js)
```

Users interact in 2D, while the system generates corresponding 3D structures dynamically.

---

## ✨ Features

### 🟦 2D Drawing Engine (Pixi.js)

* Custom-built drawing system
* Users can create walls and shapes interactively
* Designed for precision and flexibility

---

### 🟩 3D Wall Generation (Three.js)

* Converts 2D layouts into 3D walls instantly
* Real-time visualization
* Synchronization between 2D and 3D

---

### 🧩 Custom Engine Architecture

* Built custom classes for:

  * 2D rendering logic
  * 3D geometry generation
* Handles mapping between 2D coordinates → 3D structures

---

### 🔄 Interactive Mode Switching

* Switch between 2D and 3D views
* Click-based interaction to visualize 3D structures

---

### 🏗️ Dynamic Wall Creation

* Walls are generated based on user input
* Flexible placement — create anywhere in the workspace

---

## 🚧 Work in Progress

Currently under development:

### 🪟 Boolean Operations (Geometry Editing)

* Creating holes for:

  * Windows
  * Doors
* Using geometry operations (cut/subtract)
* Will enable realistic architectural modeling

---

## 🏗️ Tech Stack

* **2D Engine:** Pixi.js
* **3D Engine:** Three.js
* **Language:** JavaScript
* **Rendering:** WebGL

---

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/TejaNathi/interior.app.git
cd interior.app
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the app

```bash
npm start
```

---

## 🔍 How It Works

1. User draws layout in 2D
2. System captures geometry
3. Converts 2D lines → 3D walls
4. Renders structure in Three.js
5. Updates dynamically on interaction

---

## 🧪 Engineering Focus

This project explores:

* 2D → 3D geometry mapping
* Computational geometry
* Real-time rendering pipelines
* Interactive design systems

---

## 📈 Future Improvements

* Boolean operations for windows & doors
* Furniture placement system
* Grid snapping & precision tools
* Export to standard formats (e.g., JSON, CAD)
* Physics-based constraints

---

## 👨‍💻 Author

**Teja Nathi**

---

## 💡 Note

This project is a foundational step toward building a full-featured interior design and architectural visualization system.
