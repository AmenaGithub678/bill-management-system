// src/components/Electricity.jsx
import React from 'react';

const Electricity = () => {
  // 1) Define your cards in a local array:
  const cards = [
    {
      id: 1,
      title: 'REB',
      img: 'https://i.ibb.co.com/gZrNNWxb/E-1.png',
      desc: 'Rural Electrification Board (via Palli Bidyut Samities)',
      action: 'Pay Now',
    },
    {
      id: 2,
      title: 'DPDC',
      img: 'https://i.ibb.co.com/DDLkrjz4/E-3.png',
      desc: 'Dhaka Power Distribution Company – South & Central Dhaka',
      action: 'Pay Now',
    },
    {
      id: 3,
      title: 'PGCB',
      img: 'https://i.ibb.co.com/b59TnbCv/E-2.png',
      desc: 'Power Grid Company of Bangladesh',
      action: 'Pay Now',
    },
    {
      id: 4,
      title: 'DESCO',
      img: 'https://i.ibb.co.com/dCnQktt/E-4.png',
      desc: 'Rural Electrification Board',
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

export default Electricity;
