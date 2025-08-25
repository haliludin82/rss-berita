'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useEffect, useState } from 'react';

export default function NewsSlideshow() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/rss')
      .then((res) => res.json())
      .then((data) => setNews(data.item || []));
  }, []);

  return (
    <div className='w-full h-screen bg-black text-white'>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        slidesPerView={1}
        className='w-full h-full'
      >
        {news.map((item, i) => (
          <SwiperSlide key={i}>
            <div className='flex flex-col items-center justify-center h-full px-6 text-center'>
              <h1 className='text-2xl md:text-4xl font-bold mb-4'>
                {item.title}
              </h1>
              {item.enclosure?.url && (
                <img
                  src={item.enclosure.url}
                  alt={item.title}
                  className='max-h-[60vh] object-contain rounded-xl shadow-lg mb-6'
                />
              )}
              <div
                className='prose prose-invert max-w-2xl'
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
              <p className='mt-4 text-sm opacity-70'>
                {new Date(item.pubDate).toLocaleString('id-ID')}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
