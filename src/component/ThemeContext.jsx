import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [ThemeData, setThemeData] = useState(()=>{
    return localStorage.getItem("app-theme") || "light"
  });

  const toggleTheme = () => setThemeData(prev => prev === "light" ? "dark" : "light");
  useEffect(()=>{
    localStorage.setItem("app-theme", ThemeData)
    document.body.className = ThemeData;
  },[ThemeData])
  return (
    <ThemeContext.Provider value={{ ThemeData, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
} 

export const useTheme = () => useContext(ThemeContext);
