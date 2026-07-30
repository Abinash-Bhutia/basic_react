import { createContext, useContext } from "react";

// there we add some own default values with createContext() 
export const ThemeContext = createContext({
  themeMode: "light",
  darkTheme: () => {},
  lightTheme: () => {}
})

export const ThemeProvider = ThemeContext.Provider

// custom hook with 'useContext()'
export default function useTheme(){
  return useContext(ThemeContext)
}