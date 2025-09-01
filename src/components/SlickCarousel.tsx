"use client";

import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const images = ["/car1.png", "/car2.png", "/car3.png"];

export default function SlickCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    adaptiveHeight: true,
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Slider {...settings}>
        {images.map((src, idx) => (
          <div key={idx} className="relative w-full h-64">
            <Image
              src={src}
              alt={`carousel-${idx}`}
              fill
              className="object-cover rounded-lg"
              priority={idx === 0}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
