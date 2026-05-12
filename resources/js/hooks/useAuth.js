import { useState } from "react";
import api from "../api/axios";
import { useAuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {
    const { saveAuth, clearAuth } = useAuthContext();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    const login = async (credentials) => { 
        setLoading(true);
        setError(null);

        try {
            const response = await api.post("/auth/login", credentials);
            const token = response.data.data.token;
            const user = response.data.user;

            saveAuth(token, user);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    }

    const logout = () => {
        clearAuth();
        navigate("/login");
    }

    return { login, logout, loading, error };   
}