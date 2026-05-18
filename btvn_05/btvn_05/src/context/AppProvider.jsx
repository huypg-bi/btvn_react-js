import { AuthProvider } from "./AuthContext.jsx";
import { CountProvider } from "./CountContext.jsx";
import { LanguageProvider } from "./LanguageContext.jsx";
import { ThemeProvider } from "./ThemeContext.jsx";

export const AppProvider = ({ children }) => {
    return (
        <CountProvider>
            <ThemeProvider>
                <AuthProvider>
                    <LanguageProvider>
                        {children}
                    </LanguageProvider>
                </AuthProvider>
            </ThemeProvider>
        </CountProvider>
    );
};