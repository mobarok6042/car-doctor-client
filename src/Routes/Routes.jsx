import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main.jsx";
import Home from "../Pages/Home/Home/Home.jsx";
import LogIn from "../Pages/LogIn/LogIn.jsx";
import SignUp from "../Pages/SignUp/SignUp.jsx";
import CheckOut from "../Pages/CheckOut/CheckOut.jsx";
import About from "../Pages/Home/About/About.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Main></Main>,
    children: [
        {
            path: '/',
            element: <Home></Home>
        },
        {
          path:'/about',
          element:<About></About>
        },
        {
          path: '/login',
          element: <LogIn></LogIn>
        },
        {
          path: '/signup',
          element: <SignUp></SignUp>
        },
        {
          path: '/services/:id',
          element: <CheckOut></CheckOut>,
          loader: ({params}) => fetch(`http://localhost:5000/services/${params.id}`)
        }
    ],
  },
]);






export default router;