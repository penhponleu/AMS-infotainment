"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const bannerSlides = [
  {
    id: "s1",
    eyebrow: "AMS INFOTAINMENT",
    headline: "ព្រឹត្តិការណ៍ ​កម្សាន្ត",
    subline: "ព័ត៌មានថ្មីៗ • ភាពយន្ត • តន្ត្រី • សិល្បៈ",
    cta: "ចូលអានឥឡូវ",
    href: "/category/entertainment-news",
    accent: "#e63946",
    from: "#0a0e2a",
    to: "#1a1f4d",
    shape: "circle",
  },
  {
    id: "s2",
    eyebrow: "កម្មវិធីពិសេស",
    headline: "វានយាត្រា Season ថ្មី",
    subline: "ដំណើរស្វែងរកអាថ៌កំបាំង • ចាប់ផ្ដើមខែមិថុនា",
    cta: "មើលបន្ថែម",
    href: "/program/vanna-yeatra",
    accent: "#f4a261",
    from: "#1a0a00",
    to: "#3d1f00",
    shape: "diamond",
  },
  {
    id: "s3",
    eyebrow: "សុខភាព & សម្រស់",
    headline: "១នាទីដើម្បីសុខភាព",
    subline: "គន្លឹះសុខភាព • លំហាត់ប្រាណ • ចំណីអាហារ",
    cta: "ស្វែងយល់",
    href: "/category/health",
    accent: "#2ec4b6",
    from: "#001a18",
    to: "#003d38",
    shape: "wave",
  },
];

export default function AdBannerSwiper() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="newbanner-section">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        speed={800}
        className="newbanner-swiper"
        onSwiper={(s) => { swiperRef.current = s; }}
        onRealIndexChange={(s) => setActiveIndex(s.realIndex)}
      >
        {bannerSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <a
              href={slide.href}
              className="newbanner-card"
              style={{ background: `linear-gradient(135deg, ${slide.from} 0%, ${slide.to} 100%)` }}
            >
              <div className="newbanner-deco" style={{ "--accent": slide.accent }}>
                <div className="newbanner-deco-ring newbanner-deco-ring--lg" />
                <div className="newbanner-deco-ring newbanner-deco-ring--md" />
                <div className="newbanner-deco-bar" />
              </div>

              <div className="newbanner-body">
                <span className="newbanner-eyebrow" style={{ color: slide.accent }}>
                  {slide.eyebrow}
                </span>
                <h2 className="newbanner-headline">{slide.headline}</h2>
                <p className="newbanner-subline">{slide.subline}</p>
                <span className="newbanner-cta" style={{ background: slide.accent }}>
                  {slide.cta}
                </span>
              </div>

              <div className="newbanner-logo">
                <span className="newbanner-logo-aps">AMS</span>
                <span className="newbanner-logo-sub">INFOTAINMENT</span>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="newbanner-dots">
        {bannerSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={i === activeIndex ? "is-active" : ""}
            style={i === activeIndex ? { background: bannerSlides[i].accent, borderColor: bannerSlides[i].accent } : {}}
            aria-label={`Slide ${i + 1}`}
            onClick={() => swiperRef.current?.slideToLoop(i)}
          />
        ))}
      </div>
    </section>
  );
}
