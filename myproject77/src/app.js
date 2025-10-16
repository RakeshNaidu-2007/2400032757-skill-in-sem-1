import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Get stored theme from localStorage, or default to 'light'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // Apply theme to document body
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Toggle between light and dark
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <div className="App">
      <h1>{theme === "light" ? "☀️ Light Theme" : "🌙 Dark Theme"}</h1>
      <button onClick={toggleTheme} className="toggle-btn">
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

export default App;
