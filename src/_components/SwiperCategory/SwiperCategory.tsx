"use client"
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { category } from '@/types/categories.t';
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Image from 'next/image';



const SwiperCategory = ({ categoryProps }: { categoryProps: category[] }) => {
  return (
    <div className='w-full'>
      <Swiper
        spaceBetween={0}
        slidesPerView={"auto"}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".main-next",
          prevEl: ".main-prev",

        }}
        modules={[Navigation]}
      >
        {categoryProps.map((category, idx) => (
          <SwiperSlide key={idx} className="w-auto! m-0!">
            <Image width={400} height={400} src={category.image} alt={category.name} className='w-64.75 h-62.5 object-cover' />
            <h3 className=' mt-2 font-medium text-2xl '>
              {category.name}
            </h3>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="flex justify-center gap-2 mt-6">
        <button className="main-next w-4 h-2 rounded-full bg-gray-300"></button>
        <button className="main-prev w-4 h-2 rounded-full bg-gray-300"></button>
      </div>
    </div>

  )
}

export default SwiperCategory