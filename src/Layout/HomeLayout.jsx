import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../Component/Footer';
import Banner from '../Component/Banner';
import Nav from '../Component/Nav';
const HomeLayout = () => {
    return (
        <div>
           
        <header>
  <nav className='mx-auto my-3'>
                <Nav/>
            </nav>
            
            <Banner/>
           </header>
           <main>
            <Outlet></Outlet>
           </main>
           <Footer/>
           </div>
    );
};

export default HomeLayout;