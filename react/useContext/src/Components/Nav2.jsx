import React, {useContext, useState} from "react";
import { ThemeChangeContext } from "../Context/ThemeContext";

const {theme} = useContext(ThemeChangeContext)

const Nav2 = () => {
  return (
    <div className="flex gap-5">
      <h4>Home</h4>
      <h4>About</h4>
      <h4>Service</h4>
      <h4>{theme}</h4>
    </div>
  );
};

export default Nav2;
