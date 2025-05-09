import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../Pages/Login.jsx";
import Register from "../Pages/Register";
import Profile from "../Pages/Profile.jsx";
import BillDetails from "../Pages/BillDetails.jsx";
import PrivateRoute from "../provider/PrivateRoute.jsx";
import Bill from "../Pages/Bill.jsx";
import UpdateProfile from "../Pages/UpdateProfile.jsx";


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
      element: (<PrivateRoute>
       <Bill></Bill>
      </PrivateRoute>),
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
      path: "/updateProfile",
      Component: UpdateProfile,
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