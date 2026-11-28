import { createBrowserRouter } from "react-router"
import Home from "../Pages/Home"
import About from "../Pages/About"
import Contact from "../Pages/Contact"
import Service from "../Pages/Service"
import MainLayout from "../Layout/MainLayout"
import AuthLayout from "../Layout/AuthLayout"
export const Router = createBrowserRouter([
    {
        path:"/",
        element:<MainLayout/>,
        children:[
            {
                path:"",
                element:<Home/>
            },
            {
                path:"/about",
                element:<About/>
            },
            
            {
                path:"/contact",
                element:<Contact/>
            },
            {
                path:"/service",
                element:<Service/>
            },
            {
                path:"/auth",
                element:<AuthLayout/>
            }
        ]
    }
])