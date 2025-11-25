# ⭐ React State & Hooks – Vite Project

This project is a simple example of how to use **React State**, **useState() hook**, and basic component updates inside a **Vite + React** setup.

It shows how data changes inside a component and how React automatically re-renders the UI.

## 🚀 Features

* Built with **Vite + React**
* Uses **useState() hook**
* Simple and clean component structure
* Fast development environment
* Hot Module Reloading (HMR)

## 🛠️ Getting Started (Installation)

Follow these steps to run the project on your computer.

### **1. Install Node.js**

If you don't have Node installed, download it here:
[https://nodejs.org](https://nodejs.org)

---

### **2. Create a new Vite + React project**

```bash
npm create vite@latest react-state-hook --template react
```

---

### **3. Go into the project**

```bash
cd react-state-hook
```

---

### **4. Install dependencies**

```bash
npm install
```

---

### **5. Start development server**

```bash
npm run dev
```

Your app will run at:

```
http://localhost:5173/
```

---

## ⚛️ Example: useState Hook

Here is a simple example of how React state works inside your App.jsx:

```jsx
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React State Hook Example</h1>

      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default App;
```
---

## 📤 How to Push to GitHub

### **1. Initialize Git**

```bash
git init
```

### **2. Add all files**

```bash
git add .
```

### **3. Commit**

```bash
git commit -m "Initial React state hook project"
```

### **4. Add GitHub remote**

```bash
git remote add origin https://github.com/Naol724/react-state-hook.git
```

### **5. Push to GitHub**

```bash
git push -u origin main
```

---

## 📝 License

This project is created by **Naol Gonfa** for learning and practicing React hooks.

---
