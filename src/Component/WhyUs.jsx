// src/components/WhyUs.jsx
import React from 'react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5,
    },
  }),
};

const cards = [
  {
    title: 'Bank-Level Security',
    badge: 'Trusted',
    img: 'https://i.ibb.co.com/bRR61xXQ/secure.png',
    description: 'We use industry-standard encryption and fraud detection to keep your transactions safe.',
    tags: ['Security', 'Trust'],
  },
  {
    title: '24/7 Customer Support',
    badge: 'Live',
    img: 'https://i.ibb.co.com/xqwZggbr/customer-service.png',
    description: 'Get real-time help from our support team anytime via chat, phone, or email.',
    tags: ['Help', 'Support'],
  },
  {
    title: 'Mobile App Ready',
    badge: 'New',
    img: 'https://i.ibb.co.com/xSfZRGC3/apps.png',
    description: 'Manage and pay your utility bills from anywhere using our user-friendly mobile app.',
    tags: ['Android', 'iOS'],
  },
  {
    title: 'Easy Bill Payments',
    badge: 'Simple',
    img: 'https://i.ibb.co.com/sJQJzfjD/bill.png',
    description: 'Just log in, choose a biller, enter your details, and pay with one click.',
    tags: ['Step 1', 'Step 2'],
  },
];

const WhyUs = () => {
  return (
    <div className="px-6 py-12 ">
      <h2 className="text-3xl font-bold text-center mb-10 text-[#FF0B55]">Why Choose Us</h2>
      <p className='text-xl font-semibold text-center mb-10 text-gray-800'>More than 63,018,000 customers use PayBondhu. Meet some of our services.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="card bg-white w-80 shadow-md hover:shadow-xl transition-shadow duration-300 hover:scale-[1.03]"
          >
            <figure>
              <img src={card.img} alt={card.title} className="h-48 object-cover w-full" />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-lg">
                {card.title}
                <div className="badge badge-secondary">{card.badge}</div>
              </h2>
              <p className="text-gray-600">{card.description}</p>
              <div className="card-actions justify-end">
                {card.tags.map((tag) => (
                  <div key={tag} className="badge badge-outline">{tag}</div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WhyUs;
