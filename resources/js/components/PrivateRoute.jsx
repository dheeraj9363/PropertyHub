import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function PrivateRoute() {
    const { token } = useAuthContext();
    return token ? <Outlet /> : <Navigate to="/login" />;
}