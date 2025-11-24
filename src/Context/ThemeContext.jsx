import { createContext, useEffect, useState  } from "react";

export const ThemeContext = createContext()
export const ThemeProvider = ({children}) => {
  const [isdDarkMood, setIsDarkMood] = useState(false);
  const toggleTheme = () => {
    setIsDarkMood(!isdDarkMood);
  }

  useEffect(()=>{
    if(isdDarkMood){
      document.body.classList.add('dark')
    }else{
      document.body.classList.remove('dark')
    }
  }, [isdDarkMood])

  return (
    <ThemeContext.Provider value={{isdDarkMood , toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}