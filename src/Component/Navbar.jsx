import React from 'react';
import { Link, NavLink } from 'react-router';
import Button from '../Ui/Button';
import logoImg from "../assets/billLogo.png"
const Navbar = () => {
    return (
    <div className="px-6 shadow-md bg-white">
        <div className="flex justify-between items-center py-6  mx-auto">
                {/* Logo Section */}
                <div className="flex items-center gap-3 bg-[#6FE6FC] rounded-full px-4 py-2 shadow-sm">
                    <img src={logoImg} className="w-[40px] h-[40px] object-contain" alt="Logo" />
                    <h1 className="text-lg font-medium text-gray-800">
                        Pay<span className="font-bold text-indigo-600">Bondhu</span>
                    </h1>
                </div>

                {/* Nav Links */}
                <div className="flex gap-6 text-gray-600 text-md font-medium">
                    <NavLink 
                        to='/' 
                        className={({ isActive }) => isActive ? 'text-indigo-600 font-semibold' : 'hover:text-indigo-500 transition'}
                    >
                        Home
                    </NavLink>
                    <NavLink 
                        to='/bill' 
                        className={({ isActive }) => isActive ? 'text-indigo-600 font-semibold' : 'hover:text-indigo-500 transition'}
                    >
                        Bill
                    </NavLink>
                    <NavLink 
                        to='/user' 
                        className={({ isActive }) => isActive ? 'text-indigo-600 font-semibold' : 'hover:text-indigo-500 transition'}
                    >
                        Profile
                    </NavLink>
                </div>

                {/* Auth Buttons */}
                <div className="flex gap-4 items-center">
                    <Link to="/auth/login">
                        <Button label="Login" />
                    </Link>
                    <Link to="/auth/register">
                        <Button label="Register" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;