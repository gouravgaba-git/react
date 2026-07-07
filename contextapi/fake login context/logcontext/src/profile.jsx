import { useContext } from "react"
import { UserContext } from "./context/usercontext"
import React from "react";

export default function Profile() {
    const userstate = useContext(UserContext);
    if (!userstate.username) return (<><h1>please login</h1></>)

    return (
        <>
            <h1>welcome user : {userstate.username} </h1>
        </>
    )
}