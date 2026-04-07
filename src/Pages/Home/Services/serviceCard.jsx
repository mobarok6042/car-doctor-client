import { Link } from "react-router-dom";

const serviceCard = ({service}) => {
    const {_id, title, img, price, description} = service;
    return (
        <div className="card bg-base-100 w-96 shadow-sm border-amber-600 border-2">
            <figure className="px-3 pt-10">
                <img
                    src={img}
                    alt={title}
                    className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{title}</h2>
                <p className="text-orange-600 font-bold text-xl">Price: ${price}</p>
                <div className="card-actions">
                    <Link to={`/services/${_id}`}>
                        <button className="btn btn-primary">Book Now</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default serviceCard;