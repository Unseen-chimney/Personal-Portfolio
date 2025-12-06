import { memo, useCallback } from "react";
import { remove } from "../../datasource/api-project";
import { Link } from "react-router-dom";

const ListItemProject = memo(({ project, onRemoved }) => {

    const handleRemove = useCallback(async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                const data = await remove(id);
                if (data && data.success) {
                    if (typeof onRemoved === 'function') onRemoved(id);
                }
            } catch (err) {
                alert(err.message);
                console.error('Error removing project:', err);
            }
        }
    }, [onRemoved]);

    return (
        <tr className="hover:bg-gray-50">
            <td className="px-6 py-4">{project.title || ''}</td>
            <td className="px-6 py-4">{project.description || ''}</td>
            <td className="px-6 py-4">
                {project.completion ? new Date(project.completion).toLocaleDateString() : ''}
            </td>
            <td className="px-6 py-4 text-center">
                <Link
                    className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200 inline-block"
                    to={'/projects/edit/' + project.id}
                >
                    Edit
                </Link>
            </td>
            <td className="px-6 py-4 text-center">
                <button
                    className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition duration-200"
                    onClick={() => handleRemove(project.id)}
                >
                    Delete
                </button>
            </td>
        </tr>
    );
});

ListItemProject.displayName = 'ListItemProject';

export default ListItemProject;
