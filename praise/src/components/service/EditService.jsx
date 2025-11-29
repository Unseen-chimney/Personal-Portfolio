import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import ServiceModel from "../../datasource/serviceModel";
import { update, read } from "../../datasource/api-service";

const EditService = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [service, setService] = useState(new ServiceModel());
    const [errorMsg, setErrorMsg] = useState('');

    // When the component loads.
    useEffect(() => {
        read(id).then(data => {
            if (data) {
                setService(new ServiceModel(
                    data.id,
                    data.title,
                    data.description
                ));
            } else {
                setErrorMsg(data.message);
            }
        }).catch(err => {
            setErrorMsg(err.message);
            console.log(err);
        });
    }, [id]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setService(formData => ({ ...formData, [name]: value }));
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Submitting service: ", service);

        update(service, id)
            .then(data => {
                if (data && data.success) {
                    alert('Service updated successfully!');
                    navigate("/services/list");
                } else {
                    setErrorMsg(data.message || 'Failed to update service');
                }
            })
            .catch(err => {
                setErrorMsg(err.message);
                console.log(err);
            });
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-100 py-12 px-4">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow-xl p-8">
                    <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">Edit Service</h1>

                    {errorMsg && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                            {errorMsg}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                                Service Title
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                                id="title"
                                placeholder="Enter service title"
                                name="title"
                                value={service.title || ''}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                                id="description"
                                placeholder="Enter service description"
                                name="description"
                                rows="4"
                                value={service.description || ''}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-200 font-medium"
                                type="submit"
                            >
                                Update Service
                            </button>
                            <Link
                                to="/services/list"
                                className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 transition duration-200 font-medium text-center"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EditService;
