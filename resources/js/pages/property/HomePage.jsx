import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

export default function HomePage() {
    const { token } = useAuthContext();
    const navigate = useNavigate();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    const [properties, setProperties] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [categoryId, setCategoryId] = useState("");

    const [meta, setMeta] = useState({
        current_page: 1,
        last_page: 1,
        per_page: 15,
        total: 0,
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // ========================
    // CATEGORIES
    // ========================
    useEffect(() => {
        api.get("/categories")
            .then((res) => setCategories(res.data.data))
            .catch((err) => setError(err));
    }, []);

    // ========================
    // FETCH PROPERTIES
    // ========================
    const fetchProperties = async (page = 1) => {
        setLoading(true);
        setError(null);

        try {
            const response = await api.get("/properties", {
                params: {
                    page,
                    search,
                    category_id: categoryId,
                },
            });

            setProperties(response.data.data.data);
            setMeta(response.data.data.meta);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load properties");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties(1);
    }, []);

    // ========================
    // SEARCH
    // ========================
    const handleSearch = () => {
        fetchProperties(1);
    };

    // ========================
    // CLEAR FILTERS
    // ========================
    const handleClear = () => {
        setSearch("");
        setCategoryId("");
        setTimeout(() => fetchProperties(1), 0);
    };

    // ========================
    // DELETE
    // ========================
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this property?")) return;

        try {
            await api.delete(`/properties/${id}`);
            fetchProperties(meta.current_page);
        } catch (err) {
            alert(err.response?.data?.message || "Delete failed");
        }
    };

    return (
        <div className="container mt-4">

            {/* HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="fw-bold">Property Listings</h3>

                <Link to="/add-property" className="btn btn-primary">
                    + Add Property
                </Link>
            </div>

            {/* FILTER CARD */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">

                    <div className="row g-2 align-items-center">

                        {/* SEARCH */}
                        <div className="col-md-5">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search properties..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        {/* CATEGORY */}
                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                            >
                                <option value="">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* SEARCH BUTTON */}
                        <div className="col-md-2">
                            <button
                                onClick={handleSearch}
                                className="btn btn-dark w-100"
                            >
                                Search
                            </button>
                        </div>

                        {/* CLEAR BUTTON */}
                        <div className="col-md-2">
                            <button
                                onClick={handleClear}
                                className="btn btn-outline-secondary w-100"
                            >
                                Clear
                            </button>
                        </div>

                    </div>

                </div>
            </div>

            {/* ERROR */}
            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* LOADING */}
            {loading && (
                <div className="alert alert-info">
                    Loading...
                </div>
            )}

            {/* TABLE */}
            <div className="card shadow-sm">

                <div className="table-responsive">

                    <table className="table table-hover align-middle mb-0">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Location</th>
                                <th width="180">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {properties.map((property) => (
                                <tr key={property.id}>

                                    <td>{property.id}</td>

                                    <td>
                                        <Link
                                            to={`/property/${property.slug}`}
                                            className="fw-semibold text-decoration-none"
                                        >
                                            {property.title}
                                        </Link>
                                    </td>

                                    <td className="text-success fw-bold">
                                        ₹ {property.price}
                                    </td>

                                    <td>{property.location}</td>

                                    <td>
                                        <div className="d-flex gap-2">

                                            <button
                                                onClick={() =>
                                                    navigate(`/edit-property/${property.id}`)
                                                }
                                                className="btn btn-warning btn-sm"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(property.id)}
                                                className="btn btn-danger btn-sm"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            </div>

            {/* PAGINATION */}
            <div className="d-flex justify-content-center mt-4 gap-2">

                <button
                    disabled={meta.current_page === 1}
                    onClick={() => fetchProperties(meta.current_page - 1)}
                    className="btn btn-outline-secondary btn-sm"
                >
                    Prev
                </button>

                <span className="px-3 py-1">
                    Page {meta.current_page} of {meta.last_page}
                </span>

                <button
                    disabled={meta.current_page === meta.last_page}
                    onClick={() => fetchProperties(meta.current_page + 1)}
                    className="btn btn-outline-secondary btn-sm"
                >
                    Next
                </button>

            </div>

        </div>
    );
}