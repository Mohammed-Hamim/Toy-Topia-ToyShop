
import React, { use } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";


// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// load data
const slideDataPromise = fetch('/slideData.json').then(res => res.json());




const SwiperSlider = () => {
    const slideData = use(slideDataPromise) // data

    return (
        <div className="w-full mx-auto">
            <Swiper
                style={{
                    '--swiper-navigation-color': '#F6339A',
                    '--swiper-pagination-color': '#F63396',

                }}

            modules={[Autoplay, Pagination, Navigation, A11y]}
            spaceBetween={10}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 2000, disableOnInteraction: true }}
            loop={true}
            a11y={false}
                 
                
            >
            {slideData.map((slide, idx) => (
                <SwiperSlide key={idx}>
                    <div className="min-h-100 p-4 md:min-h-screen w-full bg-center bg-no-repeat bg-cover   rounded-md relative flex flex-col justify-center items-center"
                        style={{
                            backgroundImage: `linear-gradient(to top, 
                         black, rgba(255,255,255,0)),url(${slide.image})`
                        }} >
                        {/* overlay */}
                        <div className="text-center  space-y-5 
                                
                             ">
                            <h2 className="text-pink-500 text-2xl md:text-4xl font-bold">{slide.title}</h2>
                            <p className="text-pink-100 text-sm md:text-xl font-semibold">{slide.description}</p>
                            <button className="btn text-white bg-pink-500 border-0 px-6 ">{slide.btnText}</button>
                        </div>
                    </div>

                </SwiperSlide>
            ))}

        </Swiper>
        </div >
    );
};

export default SwiperSlider;
