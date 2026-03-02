import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const login = (email, password) => {
        // Mock login — accept any email/password
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!email || !password) {
                    reject(new Error('Email and password are required'));
                    return;
                }
                const mockUser = {
                    uid: 'user_' + email.replace(/[@.]/g, '_'),
                    email,
                    name: email.split('@')[0],
                };
                setUser(mockUser);
                resolve(mockUser);
            }, 500);
        });
    };

    const signup = (name, email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!name || !email || !password) {
                    reject(new Error('All fields are required'));
                    return;
                }
                const mockUser = {
                    uid: 'user_' + email.replace(/[@.]/g, '_'),
                    email,
                    name,
                };
                setUser(mockUser);
                resolve(mockUser);
            }, 500);
        });
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
