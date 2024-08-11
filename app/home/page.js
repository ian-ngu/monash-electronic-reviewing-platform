"use client"
import React, { useState, useRef } from 'react';
import MerchantTile from '../components/MerchantTile';

const merchantData = [
  { name: 'Wholefoods', url: 'https://static.wixstatic.com/media/cd320d_39f495631a8d4bf9bf920fc1c9e77dc8~mv2.jpg/v1/fit/w_2500,h_1330,al_c/cd320d_39f495631a8d4bf9bf920fc1c9e77dc8~mv2.jpg', rating: 4.3, reviews: 120 },
  { name: 'Guzman y Gomez', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdRa3DAeorydiNfJxiTVUitir23NKP61jqRw&s', rating: 3.8, reviews: 89 },
  { name: 'Sir John\'s', url: 'https://assets.greencaffeen.com.au/cafe/sir-johns-bar.png', rating: 4.9, reviews: 342 },
  { name: 'Boost Juice', url: 'https://www.ashfieldmall.com.au/wp-content/uploads/2022/11/BOOST_LOGO_OUTLINE_CMKY_REG_WHITE_on-green-background_MAR19-scaled.jpg', rating: 4.1, reviews: 56 },
  { name: 'Subway', url: 'https://rivergumvillage.com.au/wp-content/uploads/2017/07/Subway_Logo_OG.png', rating: 3.5, reviews: 78 },
  { name: 'Noodle Plus', url: 'https://www.monash.edu/__data/assets/image/0009/1271385/Noodle-Plus.jpg', rating: 5, reviews: 360 },
  { name: 'Nesso Cafe', url: 'https://www.monash.edu/__data/assets/image/0009/1278765/nesso.png', rating: 5, reviews: 38 },
  { name: 'Sammy\'s', url: 'https://www.monash.edu/__data/assets/image/0011/2567198/sammys-cafe-logo.png', rating: 4.5, reviews: 62 },
  { name: 'Schnitz', url: 'https://www.monash.edu/__data/assets/image/0011/577154/720x480-Schnitz-logo.png', rating: 4.1, reviews: 437 },
  { name: 'Ma Long Kitchen', url: 'https://www.monash.edu/__data/assets/image/0005/758966/ma-long-kitchen.png', rating: 4, reviews: 163 },
];

export default function Home() {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollContainerRef1 = useRef(null);
  const scrollContainerRef2 = useRef(null);

  const handleMouseDown = (e, ref) => {
    setIsDragging(true);
    setStartX(e.pageX - ref.current.offsetLeft);
    setScrollLeft(ref.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e, ref) => {
    if (!isDragging) return;
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX) ;
    ref.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="p-6">
        <div className="text-5xl font-bold text-black">Welcome Back!</div>
      </div>
      <div className="ml-8">
        <div className="text-3xl font-bold text-black">Clayton Merchants</div>
      </div>
      <div className="flex flex-wrap gap-4">
        <div
          ref={scrollContainerRef1}
          onMouseDown={(e) => handleMouseDown(e, scrollContainerRef1)}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={(e) => handleMouseMove(e, scrollContainerRef1)}
          style={{ scrollbarWidth: 'none' }} // For Firefox
          className="overflow-x-scroll overflow-y-hidden whitespace-nowrap p-4 scrollbar-hidden"
        >
          {/* Hides the scrollbar */}
          <style>
            {`
              .scrollbar-hidden::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>
          {merchantData.map((merchant, index) => (
            <div key={index} className="inline-block p-4">
              <MerchantTile
                imageUrl={merchant.url}
                name={merchant.name}
                rating={merchant.rating}
                reviews={merchant.reviews}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="ml-8">
        <div className="text-3xl font-bold text-black">Top Rated</div>
      </div>
      <div
        ref={scrollContainerRef2}
        onMouseDown={(e) => handleMouseDown(e, scrollContainerRef2)}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={(e) => handleMouseMove(e, scrollContainerRef2)}
        style={{ scrollbarWidth: 'none' }} // For Firefox
        className="overflow-x-scroll overflow-y-hidden whitespace-nowrap p-4 scrollbar-hidden"
      >
        {/* Hides the scrollbar */}
        <style>
          {`
            .scrollbar-hidden::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>
        {[...merchantData].sort((a, b) => b.rating - a.rating).map((merchant, index) => (
          <div key={index} className="inline-block p-4">
            <MerchantTile
              imageUrl={merchant.url}
              name={merchant.name}
              rating={merchant.rating}
              reviews={merchant.reviews}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
