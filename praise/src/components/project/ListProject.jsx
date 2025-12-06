import React, { useEffect, useState, useCallback, memo } from 'react';
import { list } from '../../datasource/api-project';
import ListItemProject from './ListItemProject';
import { Link } from 'react-router-dom';

const ListProject = () => {
    const [projectList, setProjectList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadProjects = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await list();
            if (data) {
                setProjectList(data || []);
            }
        } catch (err) {
            setError(err.message);
            console.error('Error loading projects:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // When the component loads.
    useEffect(() => {
        loadProjects();
    }, [loadProjects]);

    // When a item is removed.
    const handleRemove = useCallback(() => {
        loadProjects();
    }, [loadProjects]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-100 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold text-indigo-600">Projects</h1>
                    <Link
                        to="/projects/add"
                        className="bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-200 font-medium"
                    >
                        + Add New Project
                    </Link>
                </div>

                {isLoading && (
                    <div className="text-center text-2xl text-gray-600">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                        <p className="mt-4">Loading projects...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                        Error: {error}
                    </div>
                )}

                {!isLoading && !error && (
                    <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-indigo-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left">Title</th>
                                        <th className="px-6 py-4 text-left">Description</th>
                                        <th className="px-6 py-4 text-left">Completion Date</th>
                                        <th className="px-6 py-4 text-center" colSpan="2">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {projectList.map(project =>
                                        <ListItemProject
                                            key={project.id}
                                            project={project}
                                            onRemoved={handleRemove}
                                        />
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ListProject;
