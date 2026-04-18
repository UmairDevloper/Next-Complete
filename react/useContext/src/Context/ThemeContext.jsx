import React, { createContext } from 'react'
import { useState } from 'react'


export const ThemeChangeContext = createContext()

const ThemeContext = ({children}) => {
    const [theme, setTheme] = useState("light")

    const toggleColor = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }
  return (
    <ThemeChangeContext.Provider value={{theme, toggleColor}}>
        {children}
    </ThemeChangeContext.Provider>
  )
}

export default ThemeContext