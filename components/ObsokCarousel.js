import StoryImage from "./StoryImage";

function EpisodeCard({ card }) {
  return (
    <div className="obsok-episode-slide">
      <div className="episode__poster">
        <a href={card.href} className="episode__link">
          <StoryImage
            src={card.image}
            alt={card.title}
            className="episode__poster--image"
          />
        </a>
      </div>
      <div className="episode__body">
        <a href={card.href} className="episode__link">
          <span className="episode__number">{card.episode}</span>
          <h3 className="episode__title">{card.title}</h3>
        </a>
      </div>
    </div>
  );
}

export default function ObsokCarousel({ cards }) {
  if (!cards?.length) return null;

  return (
    <div className="obsok-carousel-shell">
      <div className="obsok-grid">
        {cards.map((card) => (
          <EpisodeCard key={`${card.episode}-${card.title}`} card={card} />
        ))}
      </div>
    </div>
  );
}
