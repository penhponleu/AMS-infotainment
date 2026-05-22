export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container not-found-inner">
        <p className="not-found-code">404</p>
        <h1>Page could not be found</h1>
        <p>The link may be missing, moved, or still loading from the API source.</p>
        <a href="/" className="hero-button">
          Back to homepage
        </a>
      </div>
    </main>
  );
}
