import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function PropertyForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        id: "",
        title: "",
        slug: "",
        price: "",
        location: "",
        category_id: "",
    });

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // ========================
    // FETCH CATEGORIES
    // ========================
    useEffect(() => {
        api.get("/categories")
            .then((res) => setCategories(res.data.data))
            .catch(() => setError("Failed to load categories"));
    }, []);

    // ========================
    // FETCH PROPERTY (EDIT)
    // ========================
    useEffect(() => {
        if (isEdit) {
            api.get(`/properties/${id}`)
                .then((res) => {
                    const data = res.data.data;

                    setForm({
                        id: data.id,
                        title: data.title || "",
                        slug: data.slug || "",
                        price: data.price || "",
                        location: data.location || "",
                        category_id: data.category_id || "",
                    });
                })
                .catch(() => setError("Failed to load property"));
        }
    }, [id]);

    // ========================
    // SLUG GENERATOR
    // ========================
    const generateSlug = (text) =>
        text
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-");

    // ========================
    // HANDLE CHANGE
    // ========================
    const handleChange = (e) => {
        const { name, value } = e.target;

        let updated = {
            ...form,
            [name]: value,
        };

        if (name === "title") {
            updated.slug = generateSlug(value);
        }

        setForm(updated);
    };

    // ========================
    // SUBMIT
    // ========================
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const payload = {
                ...form,
                price: Number(form.price),
            };

            if (isEdit) {
                await api.put(`/properties/${form.id}`, payload);
                setSuccess("Property updated successfully!");
            } else {
                await api.post("/properties", payload);
                setSuccess("Property created successfully!");
            }

            setTimeout(() => navigate("/"), 1000);

        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">
                <div className="col-md-6">

                    {/* CARD */}
                    <div className="card shadow-sm">

                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-0">
                                {isEdit ? "Edit Property" : "Add Property"}
                            </h4>
                        </div>

                        <div className="card-body">

                            {/* ERROR */}
                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            {/* SUCCESS */}
                            {success && (
                                <div className="alert alert-success">
                                    {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                {/* TITLE */}
                                <div className="mb-3">
                                    <label className="form-label">Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={form.title}
                                        onChange={handleChange}
                                        className="form-control"
                                        required
                                    />
                                </div>

                                {/* PRICE */}
                                <div className="mb-3">
                                    <label className="form-label">Price</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={form.price}
                                        onChange={handleChange}
                                        className="form-control"
                                        required
                                    />
                                </div>

                                {/* LOCATION */}
                                <div className="mb-3">
                                    <label className="form-label">Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={form.location}
                                        onChange={handleChange}
                                        className="form-control"
                                        required
                                    />
                                </div>

                                {/* CATEGORY */}
                                <div className="mb-3">
                                    <label className="form-label">Category</label>
                                    <select
                                        name="category_id"
                                        value={form.category_id}
                                        onChange={handleChange}
                                        className="form-select"
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* SUBMIT */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`btn w-100 ${
                                        isEdit ? "btn-warning" : "btn-primary"
                                    }`}
                                >
                                    {loading
                                        ? "Saving..."
                                        : isEdit
                                            ? "Update Property"
                                            : "Create Property"}
                                </button>

                            </form>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}