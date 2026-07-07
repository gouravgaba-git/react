import { NavLink } from "react-router-dom";

export default function Header(){
    return (<>
    <NavLink className={(e) =>`${e.isActive?"text-orange-800":"text-gray-700"}`} to="/">
        Home
    </NavLink>
    <NavLink to="/contact">
Contact
    </NavLink>
    <NavLink to="/about">
About
    </NavLink>
    </>)
}