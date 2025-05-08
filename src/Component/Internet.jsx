import React from 'react';

const Internet = () => {
    // 1) List major ISPs in Bangladesh
    const cards = [
    {
      id: 1,
      title: 'BanglaNet',
      img: 'https://i.ibb.co.com/4ZQmKMJr/net1.png',
      desc: 'BanglaNet Ltd. – Fiber & broadband services nationwide',
      action: 'Connect Now',
    },
    {
      id: 2,
      title: 'Link3',
      img: 'https://i.ibb.co.com/39fWZw9W/net2.jpg',
      desc: 'Link3 (formerly ODIN) – Metro fiber in Dhaka & Chattogram',
      action: 'Connect Now',
    },
    {
      id: 3,
      title: 'Fiber@Home',
      img: 'https://i.ibb.co.com/v4D5HrqZ/net3.png',
      desc: 'Fiber@Home Ltd. – High-speed fiber across major cities',
      action: 'Connect Now',
    },
  {
    id: 4,
    title: 'BDCOM',
    img: 'https://i.ibb.co.com/q3h5kz7h/net4.png',
    desc: 'BDCOM Online – Enterprise & residential broadband',
    action: 'Connect Now',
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

export default Internet;