import React from 'react';
import BillCard from './BillCard';

const BillContainer = ({bills}) => {
    console.log(bills)
    return (
        <div>
           <h1 className='mx-auto my-4 text-center text-lg md:text-4xl  text-[#0F0F0FB3]'>My List Of Bills </h1>

            <div className='grid grid-cols-1 mb-8 px-4'>
{
    bills.map(bill=><BillCard bill={bill}></BillCard>)
}
            </div>
        </div>
    );
};

export default BillContainer;