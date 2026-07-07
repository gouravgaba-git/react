import { useContext } from "react";
import { ThemeContext } from "./context/themecontext";

export default function Toggle() {
    const themecontext = useContext(ThemeContext);
    const changetheme = () => {
        const nextTheme = themecontext.theme === "light" ? "dark" : "light";
        themecontext.settheme(nextTheme);
        document.body.classList.toggle("dark", nextTheme === "dark");
        // if (nextTheme === "dark") {
        //     document.body.classList.add("dark");
        // } else {
        //     document.body.classList.remove("dark");
        // }
    }
    return (
        <>
            <button onClick={changetheme}> {themecontext.theme} </button>
        </>
    )
}