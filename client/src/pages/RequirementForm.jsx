import React, { useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
function RequirementForm() {
    const [formData, setFormData] = useState({
        eventType: "",
        city: "",
        budget: "",
        guests: "",
        theme: "",
        eventDate: "",
    });

    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        console.log(e.target.name, e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.eventType || !formData.city || !formData.budget) {
            alert("Please select Event Type, City and Budget.");
            return;
        }
        setLoading(true);
        setErrorMessage("");
        setVendors([]);

        try {
            const response = await api.post("/match-vendors", formData);
            setVendors(response.data);
            if (response.data.length === 0) {
                setErrorMessage(
                    "😔 No matching vendors found. Please try another city or increase your budget."
                );
            }
        } catch (error) {
            console.error(error);
setErrorMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false)
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <div className="flex justify-center mb-4">
                <Link
                    to="/admin"
                    className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-900"
                >
                    📊 Admin Dashboard
                </Link>
            </div>
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-center text-blue-600 mb-4">
                    AI-Powered Vendor Matching Engine
                </h1>
                <p className="text-center text-gray-500 mb-4">
                    Find the best vendors for your celebration using AI-powered matching.
                </p>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block mb-2 font-medium">Event Type</label>

                        <select
                            name="eventType"
                            value={formData.eventType}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        >
                            <option value="">Select Event</option>
                            <option value="Wedding">Wedding</option>
                            <option value="Birthday">Birthday</option>
                            <option value="Engagement">Engagement</option>
                            <option value="Corporate Event">Corporate Event</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">City</label>

                        <select
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        >
                            <option value="">Select City</option>
                            <option value="Chennai">Chennai</option>
                            <option value="Coimbatore">Coimbatore</option>
                            <option value="Madurai">Madurai</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Budget</label>

                        <input
                            type="number"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="Enter Budget"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Guest Count</label>

                        <input
                            type="number"
                            name="guests"
                            value={formData.guests}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="Enter Guest Count"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Theme</label>

                        <input
                            type="text"
                            name="theme"
                            value={formData.theme}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="Traditional South Indian"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Event Date</label>

                        <input
                            type="date"
                            name="eventDate"
                            value={formData.eventDate}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />
                    </div>

                    <div className="md:col-span-2 flex justify-center">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full md:w-72 text-white px-10 py-3 rounded-lg transition ${loading
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-blue-600 hover:bg-blue-700"
                                }`}
                        >
                            {loading ? "Finding Vendors..." : "🔍 Find Matching Vendors"}
                        </button>
                    </div>
                </form>

                {
                    errorMessage && (
                        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 rounded-lg p-4 mt-6 text-center">
                            {errorMessage}
                        </div>
                    )
                }
                {vendors.length > 0 && (
                    <div className="mt-10">
                        <h2 className="text-2xl font-bold mb-5">
                            Recommended Vendors
                        </h2>

                        <div className="space-y-4">
                            {vendors.map((vendor) => (
                                <div
                                    key={vendor.id}
                                    className="bg-white border border-gray-200 rounded-xl shadow-md p-5 hover:shadow-xl transition"
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800">
                                                {vendor.name}
                                            </h3>

                                            <p className="text-gray-500 mt-1">
                                                📍 {vendor.city}
                                            </p>

                                            <p className="mt-2">
                                                ⭐ <span className="font-semibold">{vendor.rating}</span>
                                            </p>

                                            <p>
                                                💰 ₹{vendor.budget.toLocaleString()}
                                            </p>

                                            <p>
                                                👨‍💼 {vendor.experience} Years Experience
                                            </p>

                                            <p className="text-green-600 font-medium mt-2">
                                                🟢 Available
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 mt-5">
                                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                                            View Details
                                        </button>

                                        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                                            Invite Vendor
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default RequirementForm;