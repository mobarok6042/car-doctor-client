import img from '../../assets/assets/images/login/login.svg';
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../../Providers/AuthProviders.jsx';


const LogIn = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { signIn } = useContext(AuthContext);

    const handleLogin = event => {
        event.preventDefault();
        // const form = event.target;
        // const email = form.email.value;
        // const password = form.password.value;
        console.log(email, password);
        signIn(email, password)
            .then(result => {
                const user = result.user;
                console.log(user);
                alert('Logged In Successfully');
                setEmail("");
                setPassword("");
            })
            .catch(error => {
                console.error(error);
            });
    }


    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row items-center">
                <div className="w-1/2 mr-12">

                    <img src={img} alt="" />
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <h1 className="text-5xl font-bold">Login now!</h1>
                        {/* form starts here */}
                        <form onSubmit={handleLogin}>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input onChange={e => setEmail(e.target.value)} type="text" placeholder="email" value={email} name="email" className="input input-bordered" />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input onChange={e => setPassword(e.target.value)} type="password" placeholder="password" value={password} name="password" className="input input-bordered" />
                                <label className="label">
                                    <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                                </label>
                            </div>
                            <div className="form-control mt-6">
                                <input className="btn btn-primary" type="submit" value="Login" />
                            </div>
                        </form>
                        <p>New to this site? <Link className="text-orange-600 font-bold" to="/signup">Sign Up</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogIn;