import { useContext, useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { AuthContext } from "../../Providers/AuthProviders";

const CheckOut = () => {
    const service = useLoaderData();
    const { title, price, _id, img } = service;
    const { user } = useContext(AuthContext);

    // ✅ Controlled state for form fields
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [date, setDate] = useState("");
    const [dueAmount, setDueAmount] = useState("$" + price);

    // ✅ Fill name and email when user is loaded
    useEffect(() => {
        if (user) {
            setName(user.name || "");   // fallback if name missing
            setEmail(user.email || "");
        }
    }, [user]);

    const handleBookService = (event) => {
        event.preventDefault();

        // ✅ Build the order object
        const order = {
            customerName: name,
            email,
            date,
            img,
            dueAmount,
            serviceName: title,
            serviceId: _id
        };

        console.log(order);

        // ✅ Send to backend
        fetch("http://localhost:5000/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(order)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.insertedId) {
                    alert("Service Booked Successfully");
                    // ✅ Reset form fields after booking
                    setDate(""); // you may also reset dueAmount if needed
                }
            })
            .catch(err => console.error(err));
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-4">Check Out: {title}</h2>

            <div className="hero bg-base-200 min-h-screen">
                <div className="card bg-base-100 w-full max-w-4xl shrink-0 shadow-2xl">
                    <form onSubmit={handleBookService}>
                        <div className="card-body">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input
                                    type="text"
                                    name="name"
                                    className="input input-bordered"
                                    placeholder="Name"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                />

                                <input
                                    type="email"
                                    name="email"
                                    className="input input-bordered"
                                    placeholder="Email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />

                                <input
                                    type="date"
                                    name="date"
                                    className="input input-bordered"
                                    placeholder="Date"
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                />

                                <input
                                    type="text"
                                    name="dueAmount"
                                    className="input input-bordered"
                                    placeholder="Due Amount"
                                    value={dueAmount}
                                    onChange={e => setDueAmount(e.target.value)}
                                />
                            </div>

                            <button className="btn btn-block mt-4" type="submit">
                                Confirm Order
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CheckOut;