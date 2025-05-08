import React from 'react';
import Nav from '../Component/Nav';
import { useLoaderData } from 'react-router';
import BillContainer from '../Component/BillContainer';

const Bill = () => {
  const data = useLoaderData()
  //console.log(data)
    return (
        <div>
  <header>
    <nav className='mx-auto my-3'>
            <Nav/>
    </nav> 
  </header>
 

 <BillContainer bills={data}></BillContainer>
        </div>
    );
};

export default Bill;