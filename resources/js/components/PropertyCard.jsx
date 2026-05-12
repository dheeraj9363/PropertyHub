import {Link} from "react-router-dom";

export default function PropertyCard({property}) {
    return (
        <div className="border rounded-lg overflow-hidden shadow-md">
            <Link to={`/property/${property.id}`}>
                <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
            </Link>
            <div className="p-4">
                <h3 className="text-xl font-bold">{property.title}</h3>
                <p className="text-gray-600">${property.price.toLocaleString()}</p>
                <p className="text-gray-500">{property.location}</p>
            </div>
            <div className="p-4">
                <Link to={`/property/${property.slug}`} className="text-blue-500 hover:text-blue-700">
                    View Details
                </Link>
            </div>
        </div>
    )
}