import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const PSwiper = ({ data, renderItem }) => {
  return (
    <div className="relative w-full max-w-6xl mx-auto">

      {/* BAL NYÍL */}
      <div
        className="custom-prev absolute -left-12 top-1/2 -translate-y-1/2 z-20
        w-12 h-12 flex items-center justify-center
        bg-white text-mainblue rounded-full shadow-lg cursor-pointer max-sm:portrait:hidden"
      >
        &lt;
      </div>

      {/* SLIDER */}
      <Swiper
        modules={[Navigation, Pagination]}
        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
        }}
        pagination={{
          clickable: true,
          el: ".custom-pagination",
        }}
        loop={data.length > 3}
        centeredSlides
        grabCursor
        speed={600}
        spaceBetween={30}
        breakpoints={{
          0: { slidesPerView: 1.15, spaceBetween: 20 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="py-14 px-4"
      >
        {data.map((item, index) => (
          <SwiperSlide
            key={item.id ?? index}
            className="
              transition-all duration-500
              opacity-60 scale-90
              [&.swiper-slide-active]:opacity-100
              [&.swiper-slide-active]:scale-95
            "
          >
            {renderItem(item)}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* JOBB NYÍL */}
      <div
        className="custom-next absolute -right-12 top-1/2 -translate-y-1/2 z-20
        w-12 h-12 flex items-center justify-center
        bg-white text-mainblue rounded-full shadow-lg cursor-pointer max-sm:portrait:hidden"
      >
        &gt;
      </div>

      {/* PAGINATION – SLIDER ALATT */}
      <div className="custom-pagination mt-2 p-4 flex justify-center"></div>

    </div>
  );
};

export default PSwiper;
