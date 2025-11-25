import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => setDark(!dark);

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      <div
        style={{
          background: dark ? "#111" : "#f5f5f5",
          color: dark ? "white" : "black",
          minHeight: "100vh",
          transition: "0.3s",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
