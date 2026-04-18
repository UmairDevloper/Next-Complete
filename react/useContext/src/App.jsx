import React, { useContext } from "react";
import Navbar from "./Components/Navbar";
import Nav2 from "./Components/Nav2";
import { useState } from "react";
import { ThemeChangeContext } from "./Context/ThemeContext";

const App = () => {
  const {theme, toggleColor} = useContext(ThemeChangeContext);
  return (
    <div>
      <div
        className={
          theme === "dark"
            ? "flex bg-gray-800 justify-between px-4 py-3"
            : "flex bg-gray-500 justify-between px-4 py-3"
        }
      >
        <Navbar />
        <Nav2 theme={theme} />
      </div>
      <button
      className="bg-green-400 px-2 py-1 border-none text-2xl "
        onClick={() => {
          toggleColor()
        }}
      >
        {theme === "dark" ? "light" : "dark"}
      </button>
    </div>
  );
};

export default App;
