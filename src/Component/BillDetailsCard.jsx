import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { MdVerified } from "react-icons/md";


const BillDetailsCard = ({billDetails}) => {
    console.log(billDetails)
    const {id,amount,bill_type,icon,organization,dueDate,billIcon} = billDetails || {}

    const { payBill, paidBills } = use(AuthContext);

    const isPaid = paidBills.includes(id);

    const handlePay = () => {
      const success = payBill(id, amount);  
      if (!success) {
        alert("Paid alert (already paid!!!!)");
      } else {
        alert("Bill paid successfully!");
      }
    };

    return (
        <div>
        <div className="bg-[#FFF2C2] text-white rounded-lg shadow-lg p-4 mb-6 flex items-center gap-6">
        <div className="relative w-28 h-28 flex-shrink-0 bg-white rounded-md overflow-hidden">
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

<div className='flex justify-around'>
<div> 
<h2 className="text-black font-semibold text-2xl">{organization}</h2></div>
<div className='flex gap-5'>
<p className='text-blue-500 font-normal text-xl'> Category:{bill_type}</p>
<p className='text-blue-500 font-normal text-xl'>Amount:{amount}</p>
<p className='text-blue-500 font-normal text-xl'>Due Date:{dueDate}</p>
</div>

</div>

<div className="card-actions justify-end">
<button
  className={`btn ${isPaid ? 'btn-success' : 'btn-primary'}`}
  onClick={handlePay}
  disabled={isPaid}>
  {isPaid ? (
                <>
                  Paid <MdVerified className="inline ml-1 text-green-600 text-xl" />
                </>
              ) : (
                "Pay Bill"
              )}
</button>
</div>
</div>
</div>
    </div>
    );
};

export default BillDetailsCard;