import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = () => {
        setUser({
            name: "Phạm Lê Lợi"
        })
    }

    const logout = () => {
        setUser(null);
    }

    return (
        <AuthContext value={{ user, login, logout }}>
            {children}
        </AuthContext>
    )
}