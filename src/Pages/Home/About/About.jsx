import person from "../../../assets/assets/images/about_us/person.jpg";
import parts from "../../../assets/assets/images/about_us/parts.jpg";


const About = () => {
    return (
        <div className="hero bg-base-200 min-h-96 mx-auto my-20">
            <div className="hero-content flex-col lg:flex-row">
                <div className="lg:w-1/2 relative ">
                    <img
                        src={person}
                        className="w-3/4 rounded-lg shadow-2xl" />
                        <img
                        src={parts}
                        className="w-1/2 rounded-lg absolute right-5 top-1/2 shadow-2xl border-8 border-amber-300" />
                </div>
                <div>
                    <h1 className="text-5xl font-bold text-amber-300">We are open!</h1>
                    <p className="py-6">
                        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                        quasi. In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                    <button className="btn btn-warning">Get more info</button>
                </div>
            </div>
        </div>
    );
};

export default About;