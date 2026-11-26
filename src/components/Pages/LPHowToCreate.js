/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-console */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable no-undef */
/* eslint-disable camelcase */
/* eslint-disable max-len */
import React from 'react'; // Add this line
// eslint-disable-next-line import/no-extraneous-dependencies
import {
  Pagination, Scrollbar, A11y, Autoplay
} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import lp_howtocreate1 from '../../assets/images/lp_howtocreate1.png';
import lp_howtocreate4 from '../../assets/images/lp_howtocreate4.png';
import lp_howtocreate3 from '../../assets/images/lp_howtocreate5.png';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

export default () => {
  return (
    <Swiper
      modules={[Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      effect="coverflow"
      autoplay={{
        delay: 2500,
        disableOnInteraction: false
      }}
      pagination={{ }}
      onSwiper={swiper => console.log(swiper)}
      onSlideChange={() => console.log('slide change')}
      centeredSlides={true}
      loop={true}
      className='max-width lg:hidden'
    >
      <SwiperSlide data-swiper-autoplay="2000">
        <div className='flex flex-col items-center justify-center gap-6 max-w-68 xl:max-w-92'>
          <div class='how-to-create-images xl:72 w-auto'>
            <img
              src={lp_howtocreate1} class='w-auto object-contain how-to-create-images xl:72'
            />
          </div>
          <div class="how-it-texts-container number-1 relative rtl:pl-0 rtl:pr-10 pl-10 rtl:xl:pl-0 rtl:xl:pr-14 xl:pl-14">
            <h2 class="how-it-texts-container-title font-medium font-circular mb-1 text-left rtl:text-right locale text-xl">Upload the Menu</h2>
            <p class="color-navy-700 line-height-xl font-circular font-normal text-md text-left rtl:text-right locale">Upload your menu, the image or file you want to create. Once installed, our generator instantly creates a unique Market. Our builder guides you through creating a flawless, professional look.</p>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide data-swiper-autoplay="2000">
        <div className='flex flex-col items-center justify-center gap-6 max-w-68 xl:max-w-92'>
          <div className='w-auto how-to-create-images xl:72'>
            <img
              src={lp_howtocreate4} className='w-auto object-contain how-to-create-images xl:72'
            />
          </div>
          <div class="how-it-texts-container number-2 relative rtl:pl-0 rtl:pr-14 pl-14 rtl:xl:pl-0 rtl:xl:pr-18 xl:pl-18">
            <h2 class="how-it-texts-container-title font-medium mb-1 text-left rtl:text-right locale text-xl">Customizable interface</h2>
            <p class="color-navy-700 line-height-xl font-circular font-normal text-md text-left rtl:text-right locale">Once your market is created, personalize it. Our tool automatically adjusts the size and resolution of your product images to fit your market perfectly without affecting their scannability. Whether it's high-quality PNG or JPG, our system ensures seamless integration.</p>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide data-swiper-autoplay="2000">
        <div className='flex flex-col items-center justify-center gap-6 max-w-68 xl:max-w-92'>
          <div className='w-auto how-to-create-images xl:72'>
            <img
              src={lp_howtocreate3} className='w-auto object-contain how-to-create-images xl:72'
            />
          </div>
          <div class="how-it-texts-container number-3 relative rtl:pl-0 rtl:pr-14 pl-14 rtl:xl:pl-0 rtl:xl:pr-18 xl:pl-18">
            <h2 class="how-it-texts-container-title font-medium mb-1 text-left rtl:text-right locale text-xl">Share and Use</h2>
            <p class="color-navy-700 line-height-xl font-circular font-normal text-md text-left rtl:text-right locale">Share the image of your grocery store online or integrate it into your website. Prepare your marker to suit your needs. Ready to share? No problem; Our builder designs your marketplace to attract your customer's attention and makes it ready to share.</p>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};
