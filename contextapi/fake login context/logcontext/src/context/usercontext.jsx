import React, { useState } from "react";
import { createContext } from "react";
export const UserContext = createContext(null);
export const UserContextProvider = (props) => {
    const [username, setUser] = useState("");
    const [password, setPassword] = useState("");
    return (
        <UserContext.Provider value={{ username, password, setUser, setPassword }}>
            {props.children}
        </UserContext.Provider>
    );
}