import { BrowserRouter, Routes, Route } from "react-router-dom";

import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";

import HomePage from "./pages/property/HomePage";
import PropertyDetail from "./pages/property/PropertyDetail";
import LoginPage from "./pages/auth/LoginPage";
import Dashboard from "./pages/property/Dashboard";
import PropertyForm from "./pages/property/PropertyForm";
import RegisterPage from "./pages/auth/RegisterPage";

const App = () => {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />

                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/property/:slug"
                    element={<PropertyDetail />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                {/* Protected Routes */}
                <Route element={<PrivateRoute />}>
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/add-property"
                        element={<PropertyForm />}
                    />

                    <Route
                        path="/edit-property/:id"
                        element={<PropertyForm />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;