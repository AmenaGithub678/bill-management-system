import React from 'react';
import Navbar from '../Component/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Component/Footer';
import Hero from '../Component/Hero';

const HomeLayout = () => {
    return (
        <div>
           
        <header>
         
            {/* </Header> */}
            {/* <section 
            className='w-11/12 mx-auto my-3'>
               <LatestNews></LatestNews> 
            </section> */}
            <nav className='w-11/12 mx-auto my-3'>
                <Navbar/>
            </nav>
            <Hero className="className='w-11/12 mx-auto my-3'"></Hero>
           </header>
           <main>
            <Outlet></Outlet>
           </main>
           <Footer/>
           </div>
    );
};

export default HomeLayout;