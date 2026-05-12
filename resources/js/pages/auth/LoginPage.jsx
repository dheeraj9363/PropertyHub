import api from "../../api/axios";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import React from "react";

const Login = () => {
    const { saveAuth, token } = useAuthContext();
    const navigate = useNavigate();

    const [formData, setFormData] = React.useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState("");

    // redirect if already logged in
    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await api.post("/auth/login", formData);

            const data = response.data?.data;
            const token = data?.token;
            const user = data?.user;

            saveAuth(token, user);

            navigate("/dashboard");

        } catch (err) {
            setError(err.response?.data?.message || "Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center vh-100 bg-light"
        >

            <div className="card shadow-lg p-4" style={{ width: "420px" }}>

                {/* HEADER */}
                <div className="text-center mb-3">
                    <h3 className="fw-bold">Welcome Back</h3>
                    <p className="text-muted mb-0">
                        Login to your account
                    </p>
                </div>

                {/* ERROR */}
                {error && (
                    <div className="alert alert-danger py-2 text-center">
                        {error}
                    </div>
                )}

                {/* FORM */}
                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter email"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Enter password"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-100"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                {/* FOOTER */}
                <div className="text-center mt-3">
                    <small>
                        Don't have an account?{" "}
                        <Link to="/register" className="text-decoration-none">
                            Sign up
                        </Link>
                    </small>
                </div>

            </div>

        </div>
    );
};

export default Login;