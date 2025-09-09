'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const testimonials = [
  {
    quote: "Pantalex helped us streamline client onboarding and ensure full revDSG compliance with zero disruption. Their deep understanding of Swiss legal workflows and AI made all the difference.",
    name: "Dr. Martina Keller",
    position: "Partner at Keller & Voss AG (Zurich)",
    image: "/images/meet-slider-1.png",
    logo: "/images/slider-logo-1.png"
  },
  {
    quote: "Working with Pantalex transformed our legal tech infrastructure. Their expertise in AI integration has significantly improved our operational efficiency.",
    name: "Dr. Thomas Weber",
    position: "Managing Partner at Weber Legal",
    image: "/images/meet-slider-2.png",
    logo: "/images/slider-logo-1.png"
  },
  {
    quote: "The team at Pantalex delivered exceptional results in modernizing our firm's digital capabilities. Their approach to legal tech is truly innovative.",
    name: "Sarah Müller",
    position: "Head of Innovation at Müller & Partners",
    image: "/images/meet-slider-3.png",
    logo: "/images/slider-logo-1.png"
  },
  {
    quote: "Pantalex's strategic guidance helped us navigate the complex world of legal tech with confidence. Their solutions are both practical and forward-thinking.",
    name: "Prof. Dr. Hans Schmidt",
    position: "Director of Legal Operations at Schmidt & Co.",
    image: "/images/meet-slider-4.png",
    logo: "/images/slider-logo-1.png"
  },
  {
    quote: "The implementation of Pantalex's solutions has revolutionized our client service delivery. Their understanding of legal workflows is unmatched.",
    name: "Dr. Laura Fischer",
    position: "Senior Partner at Fischer Legal Group",
    image: "/images/meet-slider-5.png",
    logo: "/images/slider-logo-1.png"
  }
];

export default function ClientSwiper() {
  return (
    <div className="w-full">
      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{
          clickable: true,
          el: '.swiper-pagination',
          type: 'bullets',
        }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        className="client-swiper"
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={index}>
              <div className="w-full lg:pl-10">
                <div className="flex items-center justify-center lg:mb-10 mb-6">
                  <img src="/images/quote-icon.svg" alt="quote" />
                </div>
                <p className="lg:text-[19px] text-base font-medium text-gray-1100 text-center lg:pb-16 pb-10">
                  {testimonial.quote}
                </p>
                <div className="w-full flex md:flex-row flex-col md:gap-2 gap-4 items-center justify-between lg:px-6">
                  <div className="md:pr-6 md:mr-8 md:border-r border-gray-1400">
                    <h4 className="lg:text-[22px] text-lg font-semibold text-black lg:mb-2.5 mb-1">
                      {testimonial.name}
                    </h4>
                    <p className="lg:text-lg text-base font-medium text-black">
                      {testimonial.position}
                    </p>
                  </div>
                  <div>
                    <Image
                      className="mix-blend-luminosity"
                      width={170}
                      height={70}
                      src={testimonial.logo}
                      alt="company logo"
                    />
                  </div>
                </div>
              </div>
          </SwiperSlide>
        ))}
        
        <div className="swiper-button-prev lg:!left-[33%] !z-20 !top-auto !mt-auto translate-y-5 !w-11 !h-11 !bg-white !rounded-full border border-black-1000 after:!text-black after:!text-xl"></div>
        <div className="swiper-button-next lg:!left-[60%] !z-20 !top-auto !mt-auto translate-y-5 !w-11 !h-11 !bg-white !rounded-full border border-black-1000 after:!text-black after:!text-xl"></div>
        
        <div className="swiper-pagination !bottom-6 !z-10"></div>
      </Swiper>

      <style jsx global>{`
        .client-swiper {
          padding-bottom: 80px;
        }
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #D1D5DB;
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          background: #000;
        }
        .swiper-button-prev:after,
        .swiper-button-next:after {
          font-size: 20px;
        }
      `}</style>
    </div>
  );
} 