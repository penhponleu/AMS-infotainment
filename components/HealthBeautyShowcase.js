"use client";

import Slider from "react-slick";
import PromoPortraitSlider from "./PromoPortraitSlider";
import StoryImage from "./StoryImage";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function HealthBeautyShowcase({ ads, episodes, title, actionHref, actionLabel }) {
  const adSlides =
    ads?.map((ad) => ({
      image: ad.image,
      href: ad.href,
      external: true,
      alt: ad.title || ad.brand || "Promotional banner"
    })) || [];

  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 400,
    slidesToShow: 6,
    slidesToScroll: 6,
    rows: 2,
    slidesPerRow: 1,
    responsive: [
      {
        breakpoint: 1440,
        settings: { slidesToShow: 6, slidesToScroll: 6, rows: 2 }
      },
      {
        breakpoint: 1100,
        settings: { slidesToShow: 5, slidesToScroll: 5, rows: 2 }
      },
      {
        breakpoint: 900,
        settings: { slidesToShow: 4, slidesToScroll: 4, rows: 2 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3, slidesToScroll: 3, rows: 2, arrows: false }
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 3, slidesToScroll: 3, rows: 2, arrows: false }
      },
      {
        breakpoint: 425,
        settings: { slidesToShow: 2, slidesToScroll: 2, rows: 2, arrows: false }
      },
      {
        breakpoint: 375,
        settings: { slidesToShow: 2, slidesToScroll: 2, rows: 2, arrows: false }
      },
      {
        breakpoint: 320,
        settings: { slidesToShow: 2, slidesToScroll: 2, rows: 2, arrows: false }
      }
    ]
  };

  return (
    <section className="section-block health-showcase-section">
      <div className="health-showcase-columns">
        <aside className="health-showcase-ads">
          <div className="health-showcase-ad-stage">
            <PromoPortraitSlider slides={adSlides} className="health-showcase-ad-slider" />
          </div>
        </aside>

        <div className="health-showcase-content">
          <header className="health-showcase-header">
            <h2 className="section-title">{title}</h2>
            <span className="latest-news-divider" aria-hidden="true" />
            <a className="nav-link report-news-all" href={actionHref} style={{ fontWeight: "bold" }}>
              {actionLabel}
            </a>
          </header>

          <div className="health-episodes-shell">
            <Slider {...sliderSettings} className="health-episodes-slider">
              {episodes.map((episode) => (
                <div key={`${episode.episode}-${episode.title}`} className="health-episode-slide">
                  <article className="health-episode-card">
                    <a href={episode.href} className="health-episode-link">
                      <StoryImage className="health-episode-image" src={episode.image} alt={episode.title} />
                      <div className="health-episode-copy">
                        <span className="health-episode-meta">{episode.episode}</span>
                        <h3>{episode.title}</h3>
                      </div>
                    </a>
                  </article>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
}
