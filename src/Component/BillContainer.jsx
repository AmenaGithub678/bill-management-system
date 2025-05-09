import React, { useState } from 'react';
import BillCard from './BillCard';

const BillContainer = ({bills}) => {
    // console.log(bills)

    const [selectedType, setSelectedType] = useState('all');
    
    const filteredBills =
    selectedType === 'all'
      ? bills
      : bills.filter((bill) => bill.bill_type === selectedType);


    return (
        <div>
           <h1 className='mx-auto my-4 text-center text-lg md:text-4xl  text-[#0F0F0FB3]'>My List Of Bills </h1>


           <div className='flex justify-end px-4 mb-4'>
        <select
          className='select select-bordered w-full max-w-xs'
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          <option value='all'>All</option>
          <option value='electricity'>Electricity</option>
          <option value='gas'>Gas</option>
          <option value='water'>Water</option>
          <option value='internet'>Internet</option>
          <option value='credit card bill'>Credit Card</option>
          <option value='tuition'>Tuition</option>
        </select>
      </div>


            <div className='grid grid-cols-1 mb-8 px-4'>
            {filteredBills.map((bill) => (
          <BillCard key={bill.id} bill={bill} />
        ))}
{/* {
    bills.map(bill=><BillCard bill={bill}></BillCard>)
} */}
            </div>
        </div>
    );
};

export default BillContainer;