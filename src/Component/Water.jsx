// src/components/Water.jsx
import React from 'react';

const Water = () => {
  // 1) List all water organizations here
  const cards = [
  {
  id: 1,
  title: 'DWASA',
  img: 'https://i.ibb.co.com/HLmjmB9g/water1.png',
  desc: 'Dhaka Water Supply & Sewerage Authority',
  action: 'Pay Now',
  },
 {
   id: 2,
   title: 'CWASA',
   img: 'https://i.ibb.co.com/S4XsmGgF/water2.png',
   desc: 'Chattogram Water Supply & Sewerage Authority',
   action: 'Pay Now',
 },
{
  id: 3,
  title: 'Khulna WASA',
  img: 'https://i.ibb.co.com/4ZG4TPfC/water3jpg.jpg',
  desc: 'Khulna Water Supply & Sewerage Authority',
  action: 'Pay Now',
},
{
  id: 4,
  title: 'Rajshahi WASA',
  img: 'https://i.ibb.co.com/HLdrSqQL/water4.jpg',
  desc: 'Rajshahi Water Supply & Sewerage Authority',
  action: 'Pay Now',
},
  ];

  return (
   <div className="
   grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-5 mx-auto px-12">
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

export default Water;
