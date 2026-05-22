"use client";

import { useMemo, useState } from "react";
import StoryImage from "./StoryImage";
import { getStoryHref, getStoryMeta } from "../lib/infotainment-api";

const tabConfig = {
  today: { label: "ថ្ងៃនេះ", slug: "all-news" },
  yesterday: { label: "ម្សិលមិញ", slug: "all-news" },
  beforeYesterday: { label: "ម្សិលម្ងៃ", slug: "all-news" }
};

function LatestNewsCard({ article }) {
  return (
    <article className="latest-news-card">
      <a className="latest-news-link" href={getStoryHref(article)}>
        <div className="latest-news-media">
          <StoryImage className="latest-news-image" src={article.thumbnail} alt={article.title} />
        </div>
        <div className="latest-news-copy">
          <h3>{article.title}</h3>
          <p>{getStoryMeta(article)}</p>
        </div>
      </a>
    </article>
  );
}

function LatestNewsLeadCard({ article }) {
  return (
    <article className="latest-news-lead">
      <a className="latest-news-link" href={getStoryHref(article)}>
        <div className="latest-news-media latest-news-media-lead">
          <StoryImage className="latest-news-image latest-news-image-lead" src={article.thumbnail} alt={article.title} />
        </div>
        <div className="latest-news-copy latest-news-copy-lead">
          <h3>{article.title}</h3>
          <p>{getStoryMeta(article)}</p>
        </div>
      </a>
    </article>
  );
}

export default function LatestNewsTabs({ groups }) {
  const [activeTab, setActiveTab] = useState("today");
  const currentStories = useMemo(() => groups?.[activeTab] || [], [activeTab, groups]);
  const leadStory = currentStories[0];
  const sideStories = currentStories.slice(1, 5);

  return (
    <section className="section-block latest-news-section home-section">
      <div className="latest-news-header">
        <h2 className="section-title">ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ</h2>
        <span className="latest-news-divider" aria-hidden="true" />
        <div className="latest-news-tabs" role="tablist" aria-label="Latest news tabs">
          {Object.entries(tabConfig).map(([key, tab]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeTab === key}
              className={`latest-news-tab ${activeTab === key ? "is-active" : ""}`}
              onClick={() => setActiveTab(key)}
              data-slug={tab.slug}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="latest-news-layout">
        {leadStory ? <LatestNewsLeadCard article={leadStory} /> : null}
        <div className="latest-news-grid">
          {sideStories.map((article) => (
            <LatestNewsCard key={`${activeTab}-${article.id}`} article={article} />
          ))}
        </div>
      </div>

      <div className="home-section__footer-view-more-action">
        <span className="home-section__footer-view-more-action__inner">
          <a href="/category/all-news" className="home-section__footer-view-more-action--link">
            មើលទាំងអស់
          </a>
        </span>
      </div>
    </section>
  );
}
