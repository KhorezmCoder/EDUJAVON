import React from "react";

export default function Theme() {
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  }
  return (
    <>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </>
  );
}
