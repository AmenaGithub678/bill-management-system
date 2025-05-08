import React from 'react';
import Electricity from '../Component/Electricity';
import Water from '../Component/Water';
import Gas from '../Component/Gas';
import Internet from '../Component/Internet';
import CreditCard from '../Component/CreditCard';
import Tution from '../Component/Tution';

const Home = () => {
    return (
        <div>
            <h1>Your Trusted Oraganization for payment</h1>
          <h1>Electricity</h1>
            <Electricity></Electricity>
            <h1>Water</h1>
            <Water></Water>
            <h1>Gas</h1>
            <Gas></Gas>
            <div>
    {/* …other sections… */}
    <h2 className="text-2xl font-semibold mb-4">Internet</h2>
    <Internet></Internet>
    {/* … */}
  </div>
            
            <div>
    {/* …other sections… */}
    <h2 className="text-2xl font-semibold mb-4">Credit Card Payments</h2>
   <CreditCard></CreditCard>
    {/* … */}
  </div>
  <div>
    {/* …other sections… */}
    <h2 className="text-2xl font-semibold mb-4">Tutioni</h2>
    <Tution></Tution>
    {/* … */}
  </div>
        </div>
    );
};

export default Home;