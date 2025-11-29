import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import ProjectModel from "../../datasource/projectModel";
import { update, read } from "../../datasource/api-project";

const EditProject = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [project, setProject] = useState(new ProjectModel());
    const [errorMsg, setErrorMsg] = useState('');

    // When the component loads.
    useEffect(() => {
        read(id).then(data => {
            if (data) {
                setProject(new ProjectModel(
                    data.id,
                    data.title,
                    data.description,
                    data.completion ? data.completion.split('T')[0] : ''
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
        setProject(formData => ({ ...formData, [name]: value }));
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Submitting project: ", project);

        update(project, id)
            .then(data => {
                if (data && data.success) {
                    alert('Project updated successfully!');
                    navigate("/projects/list");
                } else {
                    setErrorMsg(data.message || 'Failed to update project');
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
                    <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">Edit Project</h1>

                    {errorMsg && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                            {errorMsg}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                                Project Title
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                                id="title"
                                placeholder="Enter project title"
                                name="title"
                                value={project.title || ''}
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
                                placeholder="Enter project description"
                                name="description"
                                rows="4"
                                value={project.description || ''}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="completion" className="block text-sm font-medium text-gray-700 mb-2">
                                Completion Date
                            </label>
                            <input
                                type="date"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                                id="completion"
                                name="completion"
                                value={project.completion || ''}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-200 font-medium"
                                type="submit"
                            >
                                Update Project
                            </button>
                            <Link
                                to="/projects/list"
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

export default EditProject;
