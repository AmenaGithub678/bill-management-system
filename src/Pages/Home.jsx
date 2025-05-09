import React from 'react';
import Electricity from '../Component/Electricity';
import Water from '../Component/Water';
import Gas from '../Component/Gas';
import Internet from '../Component/Internet';
import CreditCard from '../Component/CreditCard';
import Tution from '../Component/Tution';
import WhyUs from '../Component/WhyUs';

const Home = () => {
    return (
      <div className="bg-[#ccccFF] p-6 rounded-md"> 
      <h1 className="text-center text-3xl font-semibold text-[#FF0B55] mb-6"> 
        Your Trusted Organization for Payment
      </h1>
    <p className='text-center text-3xl font-semibold text-white mb-6'>No Queues. No Delays. Just Pay.
    Electricity, Gas, Water, and Internet—Made Easy.</p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#292966] mb-2 text-center">Electricity</h2> 
        <Electricity />
      </div>
    
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#292966] mb-2 text-center">Water</h2> 
        <Water />
      </div>
    
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#292966] mb-2 text-center">Gas</h2> 
        <Gas />
      </div>
    
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#292966] mb-2 text-center">Internet</h2>
        <Internet />
      </div>
    
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#292966] mb-2 text-center">Credit Card Payments</h2>
        <CreditCard />
      </div>
    
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#292966] mb-2 text-center">Tuition</h2> 
        <Tution />
      </div>


      <div className=' '>
        <WhyUs></WhyUs>
      </div>
    </div>
    
    );
};

export default Home;