import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import ToyDetails from "../pages/ToyDetails";
import AllToys from "../pages/AllToys";
import MyProfile from "../pages/MyProfile";
import Loading from "../components/Loading";
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";
import Register from "../pages/Register";
import AuthLayout from "../Layout/AuthLayout";
import PrivateRoute from "./PrivateRoute";



export const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout></HomeLayout>,
        errorElement: <NotFound></NotFound>,
        hydrateFallbackElement: <Loading></Loading>,
        children: [
            {
                index: true,
                element: <Home></Home>,
                loader: () => fetch('/toyData.json')
            },
            {
                path: 'toyDetails/:id',
                element: <PrivateRoute><ToyDetails></ToyDetails></PrivateRoute>,
                loader: () => fetch('/toyData.json')
            },
            {
                path: 'all-toys',
                element: <PrivateRoute><AllToys></AllToys></PrivateRoute>,
                loader: () => fetch('/toyData.json')
            }

        ]
    },
    {
        path: 'auth',
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: 'my-profile',
                element: <PrivateRoute><MyProfile></MyProfile></PrivateRoute>
            },
            {
                path: 'login',
                element: <Login></Login>
            },
            {
                path: 'reset-password',
                element: <ForgotPassword></ForgotPassword>
            },
            {
                path: 'register',
                element: <Register></Register>
            }

        ]
    }
])