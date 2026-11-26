import { createBrowserRouter } from "react-router"
import Home from "../Pages/Home"
export const Router = createBrowserRouter([
    {
        path:"/",
        element:<Home/>
    }
])