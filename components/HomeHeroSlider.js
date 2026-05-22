"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function HomeHeroSlider({ slides }) {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!slides?.length) return null;

  return (
    <section className="hero-slider">
      <Swiper
        modules={[Autoplay]}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        speed={600}
        className="hero-swiper"
        breakpoints={{
          0:   { autoplay: false },
          768: { autoplay: { delay: 5000, disableOnInteraction: false } },
        }}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        onRealIndexChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {slides.map((slide) => (
          <SwiperSlide
            key={slide.title}
            className="hero-swiper-slide"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-slider__overlay" aria-hidden="true" />
            <div className="container hero-inner">
              <div className="hero-copy">
                {slide.tag ? <p className="hero-tag">{slide.tag}</p> : null}
                <h1>{slide.title}</h1>
                {slide.subtitle ? <h2>{slide.subtitle}</h2> : null}
                {slide.description ? (
                  <p className="hero-description">{slide.description}</p>
                ) : null}
                <div className="hero-actions">
                  <a href={slide.href} className="hero-button">
                    {slide.ctaLabel}
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-nav">
        <button
          type="button"
          className="hero-arrow"
          aria-label="Previous slide"
          onClick={() => swiperRef.current?.slidePrev()}
        />
        <div className="hero-dots" role="tablist" aria-label="Slides">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-label={`Slide ${i + 1}`}
              aria-selected={activeIndex === i}
              className={`hero-dot${activeIndex === i ? " is-active" : ""}`}
              onClick={() => swiperRef.current?.slideToLoop(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="hero-arrow hero-arrow--next"
          aria-label="Next slide"
          onClick={() => swiperRef.current?.slideNext()}
        />
        {slides[activeIndex]?.metaLabel ? (
          <span className="hero-meta-label">{slides[activeIndex].metaLabel}</span>
        ) : null}
      </div>
    </section>
  );
}
