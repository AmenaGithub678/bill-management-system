import React from 'react';

const Gas = () => {
    const cards = [
  {
      id: 1,
      title: 'Titas Gas',
      img: 'https://i.ibb.co.com/rG2nvLLL/gas1.png',
      desc: 'Titas Gas Transmission & Distribution Company – Dhaka & Narayanganj',
      action: 'Pay Now',
    },
    {
      id: 2,
      title: 'Jalalabad Gas',
      img: 'https://i.ibb.co.com/B5dsJkyv/gas2.jpg',
      desc: 'Jalalabad Gas Company Limited – Sylhet region',
      action: 'Pay Now',
        },
  {
    id: 3,
    title: 'Karnaphuli Gas',
    img: 'https://i.ibb.co.com/60b2F1rb/gas3.png',
    desc: 'Karnaphuli Gas Distribution Company – Chattogram region',
    action: 'Pay Now',
        },
  {
    id: 4,
    title: 'Pashchimanchal Gas',
    img: 'https://i.ibb.co.com/fcPvbQk/gas4.jpg',
    desc: 'Pashchimanchal Gas Company Limited – Khulna & Barishal',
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

export default Gas;