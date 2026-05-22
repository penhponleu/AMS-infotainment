"use client";

import Slider from "react-slick";
import StoryImage from "./StoryImage";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const baseSliderSettings = {
  dots: true,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 4500,
  infinite: true,
  speed: 550,
  slidesToShow: 1,
  slidesToScroll: 1,
  adaptiveHeight: false,
  pauseOnHover: true
};

function PromoSlide({ slide }) {
  const image = (
    <StoryImage
      className="promo-landscape-slider__image"
      src={slide.image}
      fallbackSrc="/image/promo-feature.svg"
      alt={slide.alt}
      sizes="100vw"
    />
  );

  return (
    <div className="promo-landscape-slider__slide">
      {slide.href ? (
        <a href={slide.href} className="promo-landscape-slider__link" target={slide.external ? "_blank" : undefined} rel={slide.external ? "noopener noreferrer" : undefined}>
          {image}
        </a>
      ) : (
        image
      )}
    </div>
  );
}

export default function PromoLandscapeSlider({ slides, className = "" }) {
  if (!slides?.length) return null;

  const hasMultipleSlides = slides.length > 1;
  const sliderSettings = {
    ...baseSliderSettings,
    infinite: hasMultipleSlides,
    autoplay: hasMultipleSlides
  };

  return (
    <section className={`promo-landscape-slider ${className}`.trim()} aria-label="Promotional banner slider">
      <Slider {...sliderSettings}>
        {slides.map((slide, index) => (
          <PromoSlide key={slide.image || index} slide={slide} />
        ))}
      </Slider>
    </section>
  );
}
