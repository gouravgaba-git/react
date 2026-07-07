import { createContext, useState } from "react";

export const Cartcontext = createContext(null);
export const Cartcontextprovider = (prop) =>{
    const [item,setitem] = useState([]);
    const [price ,setprice]=  useState([]);
    return(
        <Cartcontext.Provider value={{item,setitem}}>
            {prop.children}
        </Cartcontext.Provider>
    )
}