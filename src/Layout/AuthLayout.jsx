import React from 'react';
import Login from '../Pages/Login';
import { Outlet } from 'react-router';
import Register from '../Pages/Register';

const AuthLayout = () => {
    return (
        <div>
           
           <Login></Login>
           <Outlet></Outlet>
           <Register></Register>
        </div>
    );
};

export default AuthLayout;