import React from 'react';
import { Link } from 'react-router';

const BillCard = ({bill}) => {
    console.log(bill)
    const {id,amount,bill_type,icon,organization,dueDate,billIcon} = bill || {}
    return (
        <div className='mx-8'>
            <div className="bg-[#FFF2C2] text-white rounded-lg shadow-md px-5 py-4 md:px-5 mb-6 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
            <div className="relative w-24 h-24 bg-white rounded-md overflow-hidden flex-shrink-0 ">
        <img src={icon} alt={organization} className="w-full h-full object-contain" />
        {billIcon && (
          <img
            src={billIcon}
            alt="Bill type icon"
            className="w-7 h-7 absolute bottom-1 right-1 bg-red-500 p-1 rounded-full shadow-md"
          />
        )}
      </div>
  <div className="card-body"> 
    <div className=' flex flex-col md:flex-row lg:flex-row justify-around'>
   <div> 
    <h2 className="font-semibold text-xl mb-2">{organization}</h2></div>
    <div className='flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-sm sm:text-base text-blue-600'>

    <p className=''> Category:{bill_type}</p>
    <p className=''>Amount:{amount}</p>
    <p className=''>Due Date:{dueDate}</p>
    </div>
    
    </div>
    
    <div className="card-actions justify-center md:justify-end">
       <Link to={`/bil-details/${id}`}>
      <button className="btn btn-primary">See Details</button>
      </Link>
    </div>
  </div>
</div>
        </div>
    );
};

export default BillCard;