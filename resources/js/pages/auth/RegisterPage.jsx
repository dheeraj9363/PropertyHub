import api from "../../api/axios";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import React from "react";

const Register = () => {
    const { token } = useAuthContext();
    const navigate = useNavigate();

    const [formData, setFormData] = React.useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState("");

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
            await api.post("/auth/register", formData);

            // redirect to login
            navigate("/login");

        } catch (err) {
            setError(
                err?.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

            <div className="card shadow-lg p-4" style={{ width: "420px" }}>

                {/* HEADER */}
                <div className="text-center mb-3">
                    <h3 className="fw-bold">Create Account</h3>
                    <p className="text-muted mb-0">
                        Sign up to get started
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
                        <label className="form-label">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Enter name"
                            onChange={handleChange}
                            required
                        />
                    </div>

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

                    <div className="mb-3">
                        <label className="form-label">Confirm Password</label>
                        <input
                            type="password"
                            name="password_confirmation"
                            className="form-control"
                            placeholder="Confirm password"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-success w-100"
                    >
                        {loading ? "Creating account..." : "Register"}
                    </button>

                </form>

                {/* FOOTER */}
                <div className="text-center mt-3">
                    <small>
                        Already have an account?{" "}
                        <Link to="/login" className="text-decoration-none">
                            Login
                        </Link>
                    </small>
                </div>

            </div>

        </div>
    );
};

export default Register;