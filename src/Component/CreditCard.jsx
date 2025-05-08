import React from 'react';

const CreditCard = () => {
 // 1) Define your cards in a local array:
  const cards = [
   {
    id: 1,
    title: 'Standard Chartered',
    img: 'https://i.ibb.co.com/vCmx9w0c/c1.png',
    desc: 'Visa & Mastercard credit cards with reward programs',
    action: 'Apply Now',
  },
  {
    id: 2,
    title: 'Dutch-Bangla Bank',
    img: 'https://i.ibb.co.com/LzZvwBHx/c2.png',
    desc: 'Nexus Visa cards—exclusive airport lounge access',
    action: 'Apply Now',
  },
  {
    id: 3,
    title: 'BRAC Bank',
    img: 'https://i.ibb.co.com/r2bm2yDV/c3.png',
    desc: 'Brilliance & Platinum tiers with cashback & perks',
    action: 'Apply Now',
  },
  {
    id: 4,
    title: 'City Bank',
    img: 'https://i.ibb.co.com/k2FQn2c9/c4.png',
    desc: 'World & World Elite Mastercard options',
    action: 'Apply Now',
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

export default CreditCard;