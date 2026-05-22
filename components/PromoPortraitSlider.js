"use client";

import Slider from "react-slick";
import StoryImage from "./StoryImage";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const baseSliderSettings = {
  dots: true,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 4000,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  adaptiveHeight: false,
  pauseOnHover: true
};

function PortraitSlide({ slide }) {
  const image = (
    <StoryImage
      className="promo-portrait-slider__image"
      src={slide.image}
      fallbackSrc="/image/promo-feature.svg"
      alt={slide.alt || slide.title || "Promotional banner"}
      sizes="(max-width: 768px) 100vw, 390px"
    />
  );

  return (
    <div className="promo-portrait-slider__slide">
      {slide.href ? (
        <a
          href={slide.href}
          className="promo-portrait-slider__link"
          target={slide.external ? "_blank" : undefined}
          rel={slide.external ? "noopener noreferrer" : undefined}
        >
          {image}
        </a>
      ) : (
        image
      )}
    </div>
  );
}

export default function PromoPortraitSlider({ slides, className = "" }) {
  if (!slides?.length) return null;

  const hasMultipleSlides = slides.length > 1;
  const sliderSettings = {
    ...baseSliderSettings,
    infinite: hasMultipleSlides,
    autoplay: hasMultipleSlides
  };

  return (
    <aside className={`side-ad side-ad-image tall promo-portrait-slider ${className}`.trim()}>
      <Slider {...sliderSettings}>
        {slides.map((slide, index) => (
          <PortraitSlide key={slide.image || index} slide={slide} />
        ))}
      </Slider>
    </aside>
  );
}
