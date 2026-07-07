import { createContext, useState } from "react";

export const countercont = createContext(null);
export const CounterContProvider = (props) => {
    const [count,setcount] = useState(0);
    return( <countercont.Provider value={{count,setcount}}>
        {props.children}
    </countercont.Provider>
)
}