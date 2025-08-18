"use client";

import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import '../app/globals.css';

// import required modules
import { Pagination, Autoplay } from 'swiper/modules';

export default function App() {

  return (
    <div className='max-w-full'>
      <Swiper

        pagination={{
          dynamicBullets: true,
        }}
        modules={[Pagination, Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className="bg-[url('/Images/Boat.jpg')] bg-cover bg-center">
            <div className='w-[90%] lg:max-w-7xl mx-auto py-44 text-white'>
              <h1 className="text-2xl lg:text-6xl  font-bold ">
                Discover the Land of Rivers
              </h1>
              <p className="mt-4 text-sm lg:text-xl max-w-2xl">
                Sail across the Padma, Jamuna, and Meghna <br></br> experience the lifeblood of Bangladesh and witness nature’s harmony along its endless waterways.
              </p>
            </div>

          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="bg-[url('/Images/3.jpg')] bg-cover bg-center">
            <div className='w-[90%] lg:max-w-7xl mx-auto py-44 text-white'>
              <h1 className="text-2xl md:text-6xl font-bold ">
                Discover the Natural Beauty of Bangladesh
              </h1>
              <p className="mt-4 text-sm md:text-xl max-w-2xl">
                Bangladesh awaits you with its breathtaking natural beauty
                <br></br>
                From the world’s longest sea beach at Cox’s Bazar to the tranquil tea gardens of Sylhet and the mysterious mangrove forests of the Sundarbans
              </p>
            </div>

          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="bg-[url('/Images/4.jpg')] bg-cover bg-center">
            <div className='w-[90%] lg:max-w-7xl mx-auto py-44 text-white'>
              <h1 className="text-2xl md:text-6xl font-bold ">
                Adventure Awaits in the Hills
              </h1>
              <p className="mt-4 text-sm md:text-xl max-w-2xl">
                Experience Bangladesh <br></br> Sail through serene rivers, wander in lush green forests, and embrace the beauty of untouched landscapes.
              </p>
            </div>

          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
