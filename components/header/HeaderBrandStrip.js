import StoryImage from "../StoryImage";

export default function HeaderBrandStrip({ items, label }) {
  return (
    <div className="logo-strip">
      <div className="container logo-strip-inner">
        <span>{label}</span>
        {items.map((logo) => (
          <div className="logo-pill" key={logo.alt}>
            <StoryImage className="logo-pill-image" src={logo.image} alt={logo.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}
