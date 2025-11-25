import { useState, useRef } from "react";

function HomePage() {
  const [name, setName] = useState("");
  const inputRef = useRef();

  const focusInput = () => inputRef.current.focus();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to React-State-Hook Project</h1>

      <input
        ref={inputRef}
        placeholder="Enter your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={focusInput}>Focus Input</button>

      <h2>Hello, {name || "Please type your name"}</h2>
    </div>
  );
}

export default HomePage;
