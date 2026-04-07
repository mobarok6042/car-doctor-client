import { useEffect, useState } from "react";
import ServiceCard from "./serviceCard";

const Services = () => {
    
const [services, setServices] = useState([]);

useEffect(() => {
    fetch('http://localhost:5000/services')
        .then(res => res.json())
        .then(data => setServices(data))
}, [])

    return (
        <div className="my-20">
            <h3 className="text-3xl text-orange-600 text-center">Our Services</h3>
            <p className="text-center">The majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 ">
            {
                services.map(service => <ServiceCard key={service._id} service={service} />)
            }
        </div>
        </div>
    );
};

export default Services;