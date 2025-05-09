import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { MdVerified } from "react-icons/md";
import toast from 'react-hot-toast';

const BillDetailsCard = ({billDetails}) => {
    // console.log(billDetails)
    const {id,amount,bill_type,icon,organization,dueDate,billIcon} = billDetails || {}

    const { payBill, paidBills } = use(AuthContext);

    const isPaid = paidBills.includes(id);

    const handlePay = () => {
      const success = payBill(id, amount);  
      if (!success) {
        alert("Paid alert (already paid!!!!)");
      } else {
        toast.success("Bill pay successfully");
      }
    };

    return (
        <div className='px-4 sm:px-6 md:px-8'>
        <div className="bg-[#FFF2C2] text-white rounded-lg shadow-lg p-4 mb-6 flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-24 h-24 md:w-28 md:h-28">
    <img src={icon} alt={organization} className="w-full h-full object-contain" />
    {billIcon && (
      <img
        src={billIcon}
        alt="Bill type icon"
        className="w-6 h-6 md:w-7 md:h-7 absolute bottom-1 right-1"
      />
    )}
  </div>
<div className="card-body">

<div className='flex flex-col md:flex-row lg:flex-row justify-around'>
<div> 
<h2 className="text-black font-semibold text-2xl">{organization}</h2></div>
<div className='flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-sm sm:text-base text-blue-600'>
<p className=''> Category:{bill_type}</p>
<p className=''>Amount:{amount}</p>
<p className=''>Due Date:{dueDate}</p>
</div>

</div>

<div className="flex justify-end">
<button
  className={`btn ${isPaid ? 'btn-success' : 'btn-secondary'}`}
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