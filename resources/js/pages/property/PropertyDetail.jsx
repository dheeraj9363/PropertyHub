import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

export default function PropertyDetail() {
    const { slug } = useParams();

    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH PROPERTY
    useEffect(() => {
        const fetchProperty = async () => {
            try {
                setLoading(true);

                const response = await api.get(`/properties/${slug}`);
                setProperty(response.data.data);

            } catch (err) {
                setError(err.response?.data?.message || "Failed to load property");
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [slug]);

    // LOADING
    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="mt-2">Loading property details...</p>
            </div>
        );
    }

    // ERROR
    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    // NOT FOUND
    if (!property) {
        return (
            <div className="container mt-5">
                <div className="alert alert-warning">
                    Property not found
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">
                <div className="col-md-8">

                    {/* CARD */}
                    <div className="card shadow-sm">

                        <div className="card-body">

                            {/* TITLE */}
                            <h2 className="card-title fw-bold mb-2">
                                {property.title}
                            </h2>

                            {/* PRICE BADGE */}
                            <h4>
                                <span className="badge bg-success">
                                    ₹ {property.price}
                                </span>
                            </h4>

                            {/* LOCATION */}
                            <p className="text-muted mt-2">
                                📍 {property.location}
                            </p>

                            <hr />

                            {/* DETAILS GRID */}
                            <div className="row">

                                <div className="col-md-6 mb-3">
                                    <strong>Category:</strong>
                                    <div>
                                        <span className="badge bg-primary">
                                            {property.category?.name || "N/A"}
                                        </span>
                                    </div>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <strong>Owner:</strong>
                                    <div>
                                        <span className="badge bg-dark">
                                            {property.user?.name || "N/A"}
                                        </span>
                                    </div>
                                </div>

                                <div className="col-md-12 mb-3">
                                    <strong>Slug:</strong>
                                    <div className="text-muted">
                                        {property.slug}
                                    </div>
                                </div>

                            </div>

                            {/* DESCRIPTION */}
                            {property.description && (
                                <>
                                    <hr />
                                    <p className="text-secondary">
                                        {property.description}
                                    </p>
                                </>
                            )}

                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}