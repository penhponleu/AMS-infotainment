import ReportNews from "./ReportNews";

const lifestylePromoSlides = [
  {
    image: "https://s3.ams.com.kh/education/2021/05/640px_x_400px.png",
    href: "https://web.facebook.com/omoremilk",
    external: true,
    alt: "រសនិយម O'More Fresh Milk half landscape banner"
  }
];

export default function HomeSections({ reportArticles = null, lifestyleArticles = null }) {
  return (
    <>
      <ReportNews
        title="របាយការណ៍ថ្មីៗ"
        href="/category/reports"
        categoryId={971}
        perPage={4}
        prefetchedArticles={reportArticles}
      />
      <ReportNews
        title="រសនិយម"
        href="/category/life-style-news"
        categoryId={958}
        pageNo={1}
        perPage={6}
        variant="lifestyle"
        rightBannerSlides={lifestylePromoSlides}
        rightBannerHref="https://web.facebook.com/omoremilk"
        rightBannerImage="https://s3.ams.com.kh/education/2021/05/640px_x_400px.png"
        rightBannerFallbackImage="/image/promo-feature.svg"
        rightBannerAlt="រសនិយម banner"
        prefetchedArticles={lifestyleArticles}
      />
    </>
  );
}
