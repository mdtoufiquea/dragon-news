import { createBrowserRouter } from "react-router";
import Home from "../Layout/Home";
import HomePage from "../Pages/HomePage";
import CategoryNews from "../Pages/CategoryNews";

const router = createBrowserRouter(
    [
        {
            path: '/',
            Component: Home,
            children:[
                {
                    path:'',
                    Component: HomePage
                },
                {
                    path:'/category/:id',
                    Component: CategoryNews,
                    loader:() => fetch('/public/news.json')
                }
            ]
        },
        {
            path: '/auth',
            element: <h>Auth layout</h>
        },
        {
            path: '/news',
            element: <h>News layout</h>
        },
        {
            path: '/*',
            element: <h>Error404</h>
        },
        
    ]
)

export default router;