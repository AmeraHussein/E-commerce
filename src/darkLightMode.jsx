import React, { useEffect, useState } from "react";

const DarkLightMode = () => {
  const [theme, settheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const handletoggle = () => {
    settheme(theme === "dark" ? "light" : "dark");
  };
  return (
    <button onClick={handletoggle}
    className="p-3 ml-5"
    >
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
};

export default DarkLightMode;
