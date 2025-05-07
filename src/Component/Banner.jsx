import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import banner1 from '../assets/banner1.jpg';
import banner2 from '../assets/banner2.jpg';
import banner3 from '../assets/banner3.jpg';
import { Link, useNavigate } from 'react-router';
import Button from '../Ui/Button';

const slides = [
    {
      image: banner1,
      title: 'Goodbye Late Fees, Hello Easy Pay',
      text: 'Pay anytime, anywhere — in one place, with one tap, and one trusted friend. Simplify your life with PayBondhu!',
    },
    {
      image: banner2,
      title: 'Secure Transactions Every Time',
      text: 'Your peace of mind is our priority. Experience safe and reliable payments.',
    },
    {
      image: banner3,
      title: 'Fast. Simple. Trusted.',
      text: 'Join thousands who pay smarter with PayBondhu.',
    },
  ];


const Banner = () => {

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/bills');
  };

    return (
        <div className="w-full h-[500px] relative">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
   <img
    src={slide.image}
    alt={`Banner ${index + 1}`}
    className="w-full h-full object-cover"
              />
              {/* Overlay */}
  <div className="absolute top-0 left-0 w-full h-full bg-black/50 flex flex-col justify-center items-start p-10 text-white">
    <h1 className="mb-4 text-4xl font-bold max-w-3xl">{slide.title}</h1>
    <p className="mb-6 max-w-2xl text-lg">{slide.text}</p>
       <Link to="/auth/login">
        <Button onClick={handleLogin} label="Login" />
       </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    );
};

export default Banner;