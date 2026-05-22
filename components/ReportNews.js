import Link from "next/link";
import PromoLandscapeSlider from "./PromoLandscapeSlider";
import StoryImage from "./StoryImage";
import { getArticlesByCategory, getStoryHref } from "../lib/infotainment-api";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 960 640'%3E%3Crect width='960' height='640' fill='%23eceff5'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23636b7d' font-family='Georgia,serif' font-size='38'%3ENo Image%3C/text%3E%3C/svg%3E";

function buildCategoryLabel(article) {
  return (article?.categories || [])
    .map((category) => category?.name)
    .filter(Boolean)
    .join(", ");
}

function buildCategoryHref(category) {
  if (!category?.slug) {
    return "/category/all-news";
  }

  return `/category/${category.slug}`;
}

export default async function ReportNews({
  title = "",
  href = "/category/all-news",
  categoryId,
  pageNo = 1,
  perPage = 4,
  variant = "default",
  showViewAllFooter = false,
  rightBannerSlides,
  rightBannerHref,
  rightBannerImage,
  rightBannerFallbackImage = "/image/promo-feature.svg",
  rightBannerAlt = "Promotional banner",
  prefetchedArticles = null
}) {
  const { articles } = prefetchedArticles
    ? { articles: prefetchedArticles }
    : await getArticlesByCategory(categoryId, pageNo, perPage);

  const isLifestyle = variant === "lifestyle";
  const gridClassName = ["popular-news", "report-news-grid"];
  const sectionClassName = ["section-block", "report-news-section", "home-section"];
  const headerClassName = ["report-news-header"];

  if (isLifestyle) {
    gridClassName.push("report-news-grid-lifestyle");
    sectionClassName.push("report-news-section-lifestyle");
    headerClassName.push("report-news-header-lifestyle");
  }

  if (!rightBannerImage && perPage === 4) {
    gridClassName.push("report-news-grid-four");
  }

  return (
    <section className={sectionClassName.join(" ")}>
      <div className="report-news-inner">
        <div className="col-lg-12 panel-report-news">
          <div className={headerClassName.join(" ")}>
            <h2 className="section-title">{title}</h2>
            <span className="latest-news-divider" aria-hidden="true" />
            <Link className="btnTodayNews txtSectionNews report-news-all" href={href} style={{ fontWeight: "bold" }}>
              មើលទាំងអស់ ➧
            </Link>
          </div>

          <div
            className={`report-news-content ${rightBannerImage ? "has-banner" : ""} ${
              isLifestyle ? "is-lifestyle" : ""
            }`}
          >
            <div className={gridClassName.join(" ")}>
              {articles.map((article) => {
                const articleTitle = article?.title || "";
                const articleHref = getStoryHref(article);
                const categoryLabel = buildCategoryLabel(article);

                return (
                  <div className="container-report-news report-news-card" key={article.id}>
                    <div className="report-news report-news-link">
                      <Link className="report-news-media-link" href={articleHref}>
                        <div className="article-thumbnail report-news-media">
                          <StoryImage
                            src={article.thumbnail || FALLBACK_IMAGE}
                            alt={articleTitle}
                            className="report-news-image"
                          />
                        </div>
                      </Link>

                      <div className="article report-news-article">
                        <Link className="report-news-title-link" href={articleHref}>
                          <h3>{articleTitle}</h3>
                        </Link>

                        {!isLifestyle ? (
                          <div className="row report-news-meta">
                            <p className="category">
                              {article?.categories?.length
                                ? article.categories.map((category, index) => (
                                    <span key={`${article.id}-${category.slug || index}`}>
                                      <Link href={buildCategoryHref(category)}>{category?.name}</Link>
                                      {index < article.categories.length - 1 ? ", " : ""}
                                    </span>
                                  ))
                                : categoryLabel}
                            </p>
                            <p className="date">• {article.publishDate || article.post_date}</p>
                          </div>
                        ) : null}

                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {rightBannerSlides?.length ? (
              <aside className="report-news-banner report-news-banner-slider-shell">
                <PromoLandscapeSlider slides={rightBannerSlides} className="report-news-banner-slider" />
              </aside>
            ) : rightBannerImage ? (
              <aside className="report-news-banner">
                {rightBannerHref ? (
                  <a href={rightBannerHref} target="_blank" rel="noopener noreferrer" className="report-news-banner-link">
                    <StoryImage
                      className="report-news-banner-image"
                      src={rightBannerImage}
                      fallbackSrc={rightBannerFallbackImage}
                      alt={rightBannerAlt}
                    />
                  </a>
                ) : (
                  <StoryImage
                    className="report-news-banner-image"
                    src={rightBannerImage}
                    fallbackSrc={rightBannerFallbackImage}
                    alt={rightBannerAlt}
                  />
                )}
              </aside>
            ) : null}
          </div>
        </div>
      </div>

      {showViewAllFooter ? (
        <div className="home-section__footer-view-more-action">
          <span className="home-section__footer-view-more-action__inner">
            <Link href={href} className="home-section__footer-view-more-action--link">
              មើលទាំងអស់
            </Link>
          </span>
        </div>
      ) : null}
    </section>
  );
}
