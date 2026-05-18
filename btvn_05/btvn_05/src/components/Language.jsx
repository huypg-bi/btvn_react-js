import React, { useContext } from 'react'
import { LanguageContext } from '../context/LanguageContext'

export default function Language() {
    const { language, changeLanguage } = useContext(LanguageContext);

    return (
        <>
            <h1>
                {language === "vi" ? "Xin chào" : "Hello"}
            </h1>

            <button onClick={() => changeLanguage("vi")}>
                vi
            </button>

            <button onClick={() => changeLanguage("en")}>
                en
            </button>
        </>
    )
}
