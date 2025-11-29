import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import ContactModel from "../../datasource/contactModel";
import { update, read } from "../../datasource/api-contact";

const EditContact = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [contact, setContact] = useState(new ContactModel());
    const [errorMsg, setErrorMsg] = useState('');

    // When the component loads.
    useEffect(() => {
        read(id).then(data => {
            if (data) {
                setContact(new ContactModel(
                    data.id,
                    data.firstName,
                    data.lastName,
                    data.email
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
        setContact(formData => ({ ...formData, [name]: value }));
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Submitting contact: ", contact);

        update(contact, id)
            .then(data => {
                if (data && data.success) {
                    alert('Contact updated successfully!');
                    navigate("/contacts/list");
                } else {
                    setErrorMsg(data.message || 'Failed to update contact');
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
                    <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">Edit Contact</h1>

                    {errorMsg && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                            {errorMsg}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                                First Name
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                                id="firstName"
                                placeholder="Enter first name"
                                name="firstName"
                                value={contact.firstName || ''}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                                Last Name
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                                id="lastName"
                                placeholder="Enter last name"
                                name="lastName"
                                value={contact.lastName || ''}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                                id="email"
                                placeholder="email@example.com"
                                name="email"
                                value={contact.email || ''}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-200 font-medium"
                                type="submit"
                            >
                                Update Contact
                            </button>
                            <Link
                                to="/contacts/list"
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

export default EditContact;
