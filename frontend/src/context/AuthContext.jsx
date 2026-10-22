import { createContext, useContext, useEffect, useState } from "react";
import { getProfile } from "../api/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [accessToken, setAccessToken] = useState(
        localStorage.getItem("access")
    );
    const [user, setUser] = useState(null);
    const [profileLoading, setProfileLoading] = useState(
        Boolean(localStorage.getItem("access"))
    );

    useEffect(() => {
        if (!accessToken) {
            return undefined;
        }

        let active = true;
        getProfile()
            .then((profile) => {
                if (active) {
                    setUser(profile);
                }
            })
            .catch((error) => {
                console.error(
                    "Unable to load the signed-in user's profile:",
                    error.response?.data || error.message
                );
                if (active) {
                    setUser(null);
                }
            })
            .finally(() => {
                if (active) {
                    setProfileLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [accessToken]);

    const login = (access, refresh) => {

        localStorage.setItem("access", access);
        localStorage.setItem("refresh", refresh);

        setUser(null);
        setProfileLoading(true);
        setAccessToken(access);
    };

    const logout = () => {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

        setUser(null);
        setProfileLoading(false);
        setAccessToken(null);
    };

    const updateUser = (profile) => {
        setUser(profile);
    };

    const isAuthenticated = Boolean(accessToken);

    return (
        <AuthContext.Provider
            value={{
                accessToken,
                user,
                profileLoading,
                isAuthenticated,
                login,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}