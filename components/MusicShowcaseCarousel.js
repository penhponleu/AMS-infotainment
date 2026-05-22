"use client";

import { useRef } from "react";
import StoryImage from "./StoryImage";

function ArrowButton({ direction, onClick }) {
  return (
    <button
      type="button"
      className={`music-showcase-arrow music-showcase-arrow-${direction}`}
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous programs" : "Next programs"}
    >
      <span aria-hidden="true">{direction === "prev" ? "<" : ">"}</span>
    </button>
  );
}

export default function MusicShowcaseCarousel({ cards }) {
  const trackRef = useRef(null);

  function scrollByCards(direction) {
    if (!trackRef.current) {
      return;
    }

    const firstCard = trackRef.current.querySelector(".music-showcase-card");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 0;
    const styles = window.getComputedStyle(trackRef.current);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const step = (cardWidth + gap) * 2;

    trackRef.current.scrollBy({
      left: direction === "prev" ? -step : step,
      behavior: "smooth"
    });
  }

  return (
    <div className="music-showcase-shell">
      <ArrowButton direction="prev" onClick={() => scrollByCards("prev")} />
      <div className="music-showcase" ref={trackRef}>
        {cards.map((card) => (
          <article className="music-showcase-card" key={`${card.year}-${card.title}`}>
            <StoryImage className="music-showcase-image" src={card.image} alt={card.title} />
            <p>{card.year}</p>
            <h4>{card.title}</h4>
          </article>
        ))}
      </div>
      <ArrowButton direction="next" onClick={() => scrollByCards("next")} />
    </div>
  );
}
