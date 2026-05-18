import React from 'react'
import { useAuth } from '../hooks/useAuth.js';

export default function Auth() {
    const { user, login, logout } = useAuth();

    return (
        <>
            <h1>Authenication App</h1>

            {!user ? (
                <button onClick={login}>
                    Login
                </button>
            ) : (
                <>
                    <h2>Welcome {user.name}</h2>

                    <button onClick={logout}>
                        Logout
                    </button>
                </>
            )}
        </>
    )
}
