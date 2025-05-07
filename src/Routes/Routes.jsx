import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home";
import Bill from "../Pages/Bill";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../Pages/Login.jsx";
import Register from "../Pages/Register";
import Profile from "../Pages/Profile.jsx";
import BillDetails from "../Pages/BillDetails.jsx";


const router = createBrowserRouter([
    {
      path: "/",
      Component:HomeLayout,
      children:[
        {
            path: "/",
            Component: Home,
          }, 
      ],
    },
    {
      path: "/bill",
      Component: Bill,
      loader: () => fetch('/payInfo.json')
    },

    {
      path: "/bil-details/:id",
      Component: BillDetails,
      loader: () => fetch('/payInfo.json')
      
    },

    {
      path: "/user",
      Component: Profile, 
    },
    {
      path:"/auth",
      Component: AuthLayout,
      children:[
        {
          path:"/auth/login",
          Component: Login,
        },
        {
          path:"/auth/register",
          Component: Register,
        },

      ]
      },
  ]);

 export default router;