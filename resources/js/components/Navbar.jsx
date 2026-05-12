import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function Navbar() {
    const { user, token, clearAuth } = useAuthContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        clearAuth();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm px-3">

            {/* BRAND */}
            <Link className="navbar-brand fw-bold" to="/">
                🏠 Property
            </Link>

            {/* TOGGLER (mobile) */}
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            {/* MENU */}
            <div className="collapse navbar-collapse" id="navbarNav">

                <ul className="navbar-nav ms-auto align-items-center gap-3">

                    {token ? (
                        <>
                            {/* USER */}
                            <li className="nav-item">
                                <span className="nav-link fw-semibold">
                                    Hello, {user?.name}
                                </span>
                            </li>

                            {/* DASHBOARD */}
                            <li className="nav-item">
                                <Link className="nav-link" to="/dashboard">
                                    Dashboard
                                </Link>
                            </li>

                            {/* ADD PROPERTY */}
                            <li className="nav-item">
                                <Link className="nav-link" to="/add-property">
                                    Add Property
                                </Link>
                            </li>

                            {/* LOGOUT */}
                            <li className="nav-item">
                                <button
                                    onClick={handleLogout}
                                    className="btn btn-danger btn-sm"
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <li className="nav-item">
                            <Link className="btn btn-primary btn-sm" to="/login">
                                Login
                            </Link>
                        </li>
                    )}

                </ul>
            </div>
        </nav>
    );
}