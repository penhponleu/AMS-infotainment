import { notFound } from "next/navigation";
import StoryImage from "../../../components/StoryImage";
import { SiteFooter, SiteHeader } from "../../../components/SiteChrome";
import {
  getArticleBySlug,
  getStoriesByCategory,
  getStoryHref,
  getStoryMeta,
  getTrendingStories
} from "../../../lib/infotainment-api";

const ALL_NEWS_CATEGORY_HREF = "/category/all-news";
const DEFAULT_AUTHOR = {
  name: "MR. SAROHM BONRITH",
  role: "AMS Infotainment",
  avatar: "https://ui-avatars.com/api/?name=Sarohm+Bonrith&background=f7df1e&color=1e1e1e&size=128"
};

const ARTICLE_FEATURED_MEDIA = {
  "hailey-bieber-opens-up-about-the-pressure-of-being-a-mother-and-selling-rhode": [
    "https://s3.ams.com.kh/infotainment/2026/05/hailey-bieber-1.jpg",
    "https://s3.ams.com.kh/infotainment/2026/05/hailey-bieber-2.jpg",
    "https://s3.ams.com.kh/infotainment/2026/05/hailey-bieber-3.jpg"
  ]
};

const SHARE_LINKS = [
  { label: "Facebook", symbol: "f" },
  { label: "Twitter", symbol: "x" },
  { label: "Instagram", symbol: "o" },
  { label: "LinkedIn", symbol: "in" },
  { label: "Telegram", symbol: "t" },
  { label: "Print", symbol: "p" }
];

function SidebarStoryCard({ story }) {
  return (
    <a className="article-sidebar-story" href={getStoryHref(story)}>
      <StoryImage className="article-sidebar-story-image" src={story.thumbnail} alt={story.title} />
      <div className="article-sidebar-story-copy">
        <p>{story.post_date}</p>
        <h4>{story.title}</h4>
      </div>
    </a>
  );
}

function RelatedStoryCard({ story, compact = false }) {
  return (
    <article className={`article-related-card ${compact ? "is-compact" : ""}`}>
      <a className="article-related-link" href={getStoryHref(story)}>
        <StoryImage className="article-related-image" src={story.thumbnail} alt={story.title} />
        <div className="article-related-copy">
          <h3>{story.title}</h3>
          <p>{getStoryMeta(story)}</p>
          <span>{story.post_date}</span>
        </div>
      </a>
    </article>
  );
}

function getPrimaryCategory(article) {
  const matched = (article?.categories || []).find((category) => category.slug === article?.category);
  return matched || article?.categories?.[0] || null;
}

function getArticleBodyHtml(article) {
  if (article?.content) return article.content;

  const blocks = [];
  if (article?.description) {
    blocks.push(`<p>${article.description}</p>`);
    blocks.push(`<p>${article.description}</p>`);
  }

  return blocks.join("");
}

function getFeaturedImages(article, relatedStories = []) {
  const curated = ARTICLE_FEATURED_MEDIA[article?.slug];
  if (curated?.length) return curated;

  const candidates = [article?.thumbnail, ...relatedStories.map((story) => story?.thumbnail)].filter(Boolean);
  return [...new Set(candidates)].slice(0, 3);
}

function buildStoryRail(stories = [], currentId) {
  return stories.filter((story) => story?.id && story.id !== currentId);
}

function getPrevNextStories(stories = [], currentId) {
  const ordered = buildStoryRail(stories, currentId);
  return {
    previous: ordered[0] || null,
    next: ordered[1] || null
  };
}

function ArticleShell({ article, popularStories, relatedStories, latestStories }) {
  const primaryCategory = getPrimaryCategory(article);
  const primaryCategoryHref = primaryCategory?.slug ? `/category/${primaryCategory.slug}` : ALL_NEWS_CATEGORY_HREF;
  const bodyHtml = getArticleBodyHtml(article);
  const featuredImages = getFeaturedImages(article, relatedStories);
  const spotlightStories = buildStoryRail(latestStories, article.id).slice(0, 5);
  const moreFromCategory = buildStoryRail(relatedStories, article.id).slice(0, 6);
  const sameTopicStories = buildStoryRail(popularStories, article.id).slice(0, 6);
  const { previous, next } = getPrevNextStories([...relatedStories, ...latestStories], article.id);
  const author = {
    name: article?.authorName || DEFAULT_AUTHOR.name,
    role: article?.authorDescription || DEFAULT_AUTHOR.role,
    avatar: article?.authorAvatar || DEFAULT_AUTHOR.avatar
  };

  return (
    <>
      <SiteHeader />
      <main className="article-page">
        <div className="container article-container">
          <nav className="article-breadcrumbs" aria-label="Breadcrumb">
            <a href="/">ទំព័រដើម</a>
            <span>›</span>
            <a href={primaryCategoryHref}>{primaryCategory?.name || article.category}</a>
            <span>›</span>
            <span>{article.title}</span>
          </nav>

          <div className="article-layout">
            <article className="article-main">
              <StoryImage className="article-hero" src={featuredImages[0] || article.thumbnail} alt={article.title} />
              <h1 className="article-title">{article.title}</h1>
              <div className="article-meta">
                <span>{getStoryMeta(article)}</span>
                <span>•</span>
                <span>{article.post_date}</span>
              </div>

              <div className="article-body" dangerouslySetInnerHTML={{ __html: bodyHtml }} />

              {featuredImages[1] ? (
                <figure className="article-inline-figure article-inline-figure-large">
                  <StoryImage className="article-inline-image" src={featuredImages[1]} alt={article.title} />
                </figure>
              ) : null}

              {featuredImages[2] ? (
                <figure className="article-inline-figure">
                  <StoryImage className="article-inline-image" src={featuredImages[2]} alt={article.title} />
                </figure>
              ) : null}

              <section className="article-author-card">
                <StoryImage className="article-author-avatar" src={author.avatar} alt={author.name} />
                <div className="article-author-copy">
                  <p>{author.name}</p>
                  <h2>{author.role}</h2>
                  <span>{article.excerpt || article.description}</span>
                </div>
              </section>

              <div className="article-share-row" aria-label="Share article">
                {SHARE_LINKS.map((link) => (
                  <a href="#" className="article-share-link" key={link.label} aria-label={link.label}>
                    {link.symbol}
                  </a>
                ))}
              </div>

              <div className="article-banner">
                <StoryImage
                  className="article-banner-image"
                  src="https://s3.ams.com.kh/infotainment/2025/07/Milk-2.jpg"
                  alt="Promotional banner"
                />
              </div>
            </article>

            <aside className="article-sidebar">
              <div className="article-sidebar-card">
                <div className="article-sidebar-header">
                  <h2>ប្រធានបទពេញនិយម</h2>
                  <a href={ALL_NEWS_CATEGORY_HREF}>មើលទាំងអស់</a>
                </div>
                <div className="article-ranking-list">
                  {popularStories.slice(0, 5).map((story, index) => (
                    <a className="article-ranking-item" href={getStoryHref(story)} key={story.id}>
                      <span>{index + 1}</span>
                      <p>{story.title}</p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="article-sidebar-ad">
                <StoryImage
                  className="article-sidebar-ad-image"
                  src="https://s3.ams.com.kh/infotainment/2025/07/Milk-2.jpg"
                  alt="Promotional banner"
                />
              </div>

              <div className="article-sidebar-card">
                <div className="article-sidebar-header">
                  <h2>ព័ត៌មានថ្មី</h2>
                </div>
                <div className="article-sidebar-story-list">
                  {spotlightStories.slice(0, 3).map((story) => (
                    <SidebarStoryCard story={story} key={story.id} />
                  ))}
                </div>
              </div>

              <div className="article-sidebar-card">
                <div className="article-sidebar-header">
                  <h2>ជុំវិញកម្សាន្ត</h2>
                </div>
                <div className="article-sidebar-mini-list">
                  {sameTopicStories.slice(0, 4).map((story) => (
                    <SidebarStoryCard story={story} key={story.id} />
                  ))}
                </div>
              </div>

              <div className="article-sidebar-ad article-sidebar-ad-secondary">
                <StoryImage
                  className="article-sidebar-ad-image"
                  src="https://s3.ams.com.kh/infotainment/2025/03/BG-H.jpg"
                  alt="Secondary promotional banner"
                />
              </div>
            </aside>
          </div>

          <section className="article-related-shell">
            <div className="article-related-grid">
              <div className="article-related-column">
                <div className="article-section-header">
                  <h2>ចុងក្រោយបំផុត</h2>
                  <a href={ALL_NEWS_CATEGORY_HREF}>ព័ត៌មានថ្មី</a>
                </div>
                <div className="article-related-stack">
                  {spotlightStories.slice(0, 5).map((story) => (
                    <RelatedStoryCard story={story} compact key={story.id} />
                  ))}
                </div>
              </div>

              <div className="article-related-column article-related-column-wide">
                <div className="article-section-header">
                  <h2>មាតិកាទាក់ទង</h2>
                  <a href={primaryCategoryHref}>អានបន្ថែម</a>
                </div>
                <div className="article-related-highlight">
                  {moreFromCategory[0] ? <RelatedStoryCard story={moreFromCategory[0]} key={moreFromCategory[0].id} /> : null}
                </div>
                <div className="article-related-stack">
                  {moreFromCategory.slice(1, 6).map((story) => (
                    <RelatedStoryCard story={story} compact key={story.id} />
                  ))}
                </div>
                <div className="article-related-ad">
                  <StoryImage
                    className="article-related-ad-image"
                    src="https://s3.ams.com.kh/infotainment/2025/03/BG-H.jpg"
                    alt="Related content banner"
                  />
                </div>
              </div>
            </div>
          </section>

          <nav className="article-post-nav" aria-label="Article pagination">
            <div className="article-post-nav-card">
              <p>Previous Post</p>
              {previous ? (
                <a href={getStoryHref(previous)}>
                  <strong>{previous.title}</strong>
                  <span>{getStoryMeta(previous)}</span>
                </a>
              ) : (
                <span>â€”</span>
              )}
            </div>
            <div className="article-post-nav-card article-post-nav-card-next">
              <p>Next Post</p>
              {next ? (
                <a href={getStoryHref(next)}>
                  <strong>{next.title}</strong>
                  <span>{getStoryMeta(next)}</span>
                </a>
              ) : (
                <span>â€”</span>
              )}
            </div>
          </nav>

          <section className="article-read-next">
            <div className="article-section-header">
              <h2>អត្ថបទពាក់ព័ន្ធ</h2>
              <a href={ALL_NEWS_CATEGORY_HREF}>View all</a>
            </div>
            <div className="article-read-next-grid">
              {sameTopicStories.slice(0, 4).map((story) => (
                <RelatedStoryCard story={story} key={story.id} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export async function generateMetadata({ params }) {
  const article = await getArticleBySlug(params.category, params.slug);

  if (!article) {
    return {
      title: "Article Not Found"
    };
  }

  return {
    title: article.title,
    description: article.excerpt || article.description || article.title
  };
}

export default async function ArticlePage({ params }) {
  const article = await getArticleBySlug(params.category, params.slug);

  if (!article) {
    notFound();
  }

  const primaryCategory = getPrimaryCategory(article);
  const categoryKey = primaryCategory?.slug || article.category;

  const [popularStories, relatedStories, latestStories] = await Promise.all([
    getTrendingStories(8),
    getStoriesByCategory(categoryKey, 10),
    getTrendingStories(12)
  ]);

  return (
    <ArticleShell
      article={article}
      popularStories={popularStories}
      relatedStories={relatedStories}
      latestStories={latestStories}
    />
  );
}
