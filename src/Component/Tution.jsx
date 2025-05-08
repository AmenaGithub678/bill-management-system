import React from 'react';

const Tution = () =>  {
const cards = [
  {
    id: 1,
    title: 'North South University',
    img: 'https://i.ibb.co.com/xc3cWDj/e1.png',
    desc: 'Pay your semester fees securely via online payment gateway.',
    action: 'Pay Now',
  },
 {
   id: 2,
   title: 'BRAC University',
   img: 'https://i.ibb.co.com/DDdpHRqb/e2.png',
   desc: 'BRACU tuition payments supported by mobile banking & cards.',
   action: 'Pay Now',
 },
{
  id: 3,
  title: 'University of Dhaka',
  img: 'https://i.ibb.co.com/G3NVH3tF/e3.png',
  desc: 'Now accept DU exam & course fees through our platform.',
  action: 'Pay Now',
},
{
  id: 4,
  title: 'Independent University',
  img: 'https://i.ibb.co.com/gbQK2MWb/i4.png',
  desc: 'Pay IUB tuition and lab fees with ease from home.',
  action: 'Pay Now',
},
    ];
  
return (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-5 mx-auto px-12">
    {cards.map(card => (
      <div key={card.id} className="card bg-base-100 shadow-sm">
        <figure className="p-4">
          <img
         src={card.img}
         alt={card.title}
         className="h-24 object-contain mx-auto"
       />
    </figure>
    <div className="card-body">
      <h2 className="card-title">{card.title}</h2>
      <p className="text-sm text-gray-600">{card.desc}</p>
      <div className="card-actions justify-end">
        <button className="btn btn-primary">{card.action}</button>
         </div>
          </div>
           </div>
        ))}
      </div>
    );
  };

export default Tution;