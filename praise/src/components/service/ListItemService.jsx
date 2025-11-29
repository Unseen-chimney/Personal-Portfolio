import { remove } from "../../datasource/api-service";
import { Link } from "react-router-dom";

const ListItemService = ({ service, onRemoved }) => {

    const handleRemove = (id) => {
        if (window.confirm('Are you sure you want to delete this service?')) {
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
            <td className="px-6 py-4">{service.title || ''}</td>
            <td className="px-6 py-4">{service.description || ''}</td>
            <td className="px-6 py-4 text-center">
                <Link
                    className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200 inline-block"
                    to={'/services/edit/' + service.id}
                >
                    Edit
                </Link>
            </td>
            <td className="px-6 py-4 text-center">
                <button
                    className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition duration-200"
                    onClick={() => handleRemove(service.id)}
                >
                    Delete
                </button>
            </td>
        </tr>
    );
}

export default ListItemService;
