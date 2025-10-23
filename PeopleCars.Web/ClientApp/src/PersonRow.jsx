import React from 'react';
import { Link } from 'react-router-dom';

function PersonRow({ person, carCount }) {
    return (
        <tr>
            <td>{person.firstName}</td>
            <td>{person.lastName}</td>
            <td>{person.age}</td>
            <td>{carCount}</td>
            <td>
                <Link to={`/add-car/${person.id}`} className="btn btn-success btn-sm">Add Car</Link>
            </td>
            <td>
                <Link to={`/delete-cars/${person.id}`} className="btn btn-danger btn-sm">Delete Cars</Link>
            </td>
        </tr>
    );
}

export default PersonRow;