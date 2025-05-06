import React from 'react';
import bgImg from "../assets/bill.jpg"
import Button from '../Ui/Button';
import { Link } from 'react-router';
const Hero = () => {
    return (
    <div className="hero w-11/12 mx-auto ">
        <img  src={bgImg} className="hero min-h-screen "/>
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-4xl font-bold">Goodbye Late Fees,Hello Easy Pay</h1>
            <p className="mb-5">
            "Pay anytime, anywhere — in one place, with one tap, and one trusted friend. Simplify your life with PayBondhu!"
            </p>
            <Link to="/auth/login">
                <Button label="Login" />
            </Link>
          </div>
        </div>
      </div>
    );
};

export default Hero;