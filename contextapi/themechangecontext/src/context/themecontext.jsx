import { createContext, useState } from "react";

export const ThemeContext = createContext(null);

export const ThemeContextProvider = (prop) =>{
    const [theme,settheme] = useState("light");
    return(
        <ThemeContext.Provider value={{theme,settheme}}>
            {prop.children}
        </ThemeContext.Provider>
    )
}