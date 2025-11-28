import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved user in localStorage
        const savedUser = localStorage.getItem('taskTrackerUser');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock login logic
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email && password) {
                    // Try to find user in registered users
                    const registeredUsers = JSON.parse(localStorage.getItem('taskTrackerRegisteredUsers') || '[]');
                    const foundUser = registeredUsers.find(u => u.email === email);

                    let userToLogin;

                    if (foundUser) {
                        userToLogin = foundUser;
                    } else {
                        // Fallback for demo purposes if user wasn't registered via signup
                        const derivedName = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);
                        userToLogin = {
                            id: 1,
                            name: derivedName, // Dynamic name from email
                            email: email,
                            role: "Admin",
                            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(derivedName)}&background=random`
                        };
                    }

                    setUser(userToLogin);
                    localStorage.setItem('taskTrackerUser', JSON.stringify(userToLogin));
                    resolve(userToLogin);
                } else {
                    reject(new Error("Invalid credentials"));
                }
            }, 800); // Simulate network delay
        });
    };

    const signup = (name, email, password) => {
        // Mock signup logic
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (name && email && password) {
                    const newUser = {
                        id: Math.floor(Math.random() * 10000),
                        name: name,
                        email: email,
                        role: "User",
                        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`
                    };

                    // Save to registered users list
                    const registeredUsers = JSON.parse(localStorage.getItem('taskTrackerRegisteredUsers') || '[]');
                    registeredUsers.push(newUser);
                    localStorage.setItem('taskTrackerRegisteredUsers', JSON.stringify(registeredUsers));

                    setUser(newUser);
                    localStorage.setItem('taskTrackerUser', JSON.stringify(newUser));
                    resolve(newUser);
                } else {
                    reject(new Error("Invalid data"));
                }
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('taskTrackerUser');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
