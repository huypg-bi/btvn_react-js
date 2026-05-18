import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

export default function Theme() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <>
            <div
                style={{
                    background: theme === "light" ? "#fff" : "#222",
                    color: theme === "light" ? "#000" : "#fff",
                    height: "100vh",
                }}
            />

            <button onClick={toggleTheme}>
                {theme === "light" ? "dark" : "light"}
            </button>
        </>
    )
}
