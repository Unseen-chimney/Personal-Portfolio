import { remove } from "../../datasource/api-project";
import { Link } from "react-router-dom";

const ListItemProject = ({ project, onRemoved }) => {

    const handleRemove = (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            remove(id)
                .then(data => {
                    if (data && data.success) {
                        if (typeof onRemoved === 'function') onRemoved(id);
                    }
                })
                .catch(err => {
                    alert(err.message);
                    console.log(err);
                });
        }
    };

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
}

export default ListItemProject;
