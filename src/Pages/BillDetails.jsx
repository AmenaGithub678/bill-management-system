import React, { useEffect, useState } from 'react';
import Nav from '../Component/Nav';
import { useLoaderData, useParams } from 'react-router';
import BillDetailsCard from '../Component/BillDetailsCard';

const BillDetails = () => {
    const data = useLoaderData();
    const {id} = useParams();
   

const [billDetails,setBillDetails]=useState({});
//  console.log(data,id,billDetails);
    useEffect(()=>{
 
        const billDetails = data.find(oneBill=> oneBill.id == id);
        setBillDetails(billDetails)
    },[data,id])
    return (
        <div>
            <header>
                <Nav/>
            </header>
            <div className='<div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">'> 
            <h1 className='mx-auto my-4 text-center text-4xl text-[#0F0F0FB3]'>Bill Details</h1>
            </div>
            
            
 <BillDetailsCard billDetails={billDetails}></BillDetailsCard>
        </div>
    );
};

export default BillDetails;