import React from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Navigation, Pagination } from 'swiper/modules';
import { reviews } from '../Utilities/reviews';
import Rating from '../Component/Rating';


const Testimonial = () => {
  return (
    <section className='max-w-screen-2xl container mx-auto px-4 py-6'>
      <div className='text-center mb-12'>
        <h3 className='text-lg font-semibold text-[#e58411] mb-4 uppercase'>testimonialss</h3>
        <h2 className='capitalize text-4xl font-bold mb-4'>our clients reviews</h2>
      </div>

      {/* reivew cart */}
      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >

        {
          reviews.map((review, index) => (
            <SwiperSlide key={index} className='bg-no-repeat bg-cover rounded-lg' style={{ backgroundImage: `url(${review.coverImg})` }}>
              <div className='md:h-[547px] flex items-center justify-center mb-4'>
                <div className='mt-16 mb-5 bg-white border rounded-lg md:w-4/5 w-full p-4 relative'>
                  <img src={review.image} alt={review.name} className='size-20 absolute -top-10 ring-2 ring-[#e58411] object-cover rounded-full left-1/2 -translate-x-1/2'/>

                  <div className='text-center mt-16'>
                    <h1 className='text-lg font-semibold dark:white'>{review.name}</h1>
                    <p className='mb-3 text-gray-600 dark:black'>Verified Customer</p>
                    <p className='text-gray-500 dark:text-black mb-4'>{review.review}</p>
                    <div className='w-full  mx-auto mb-2 flex items-center justify-center tet-center'><Rating rating={review.rating}/></div>
                  </div>
                  
                </div>

              </div>
            </SwiperSlide>
          ))
        }


      </Swiper>
    </section>
  )
}

export default Testimonial