import { notFound, redirect } from "next/navigation";
import StoryImage from "../../../components/StoryImage";
import { getCategoryBySlug, resolveLegacyCategoryRoute } from "../../../lib/categories";
import {
  getArticlesByCategory,
  getCategoryMetaFromStories,
  getStoryHref,
  getStoryMeta
} from "../../../lib/infotainment-api";

const PAGE_SIZE = 6;

function resolveCategorySlug(slugParts = []) {
  if (slugParts.length === 1) {
    const [slug] = slugParts;

    if (getCategoryBySlug(slug)) {
      return { canonicalSlug: slug, shouldRedirect: false };
    }

    const legacySlug = resolveLegacyCategoryRoute(slug);
    if (legacySlug) {
      return { canonicalSlug: legacySlug, shouldRedirect: true };
    }

    return null;
  }

  if (slugParts.length === 2) {
    const [sectionSlug, typeSlug] = slugParts;
    const legacySlug = resolveLegacyCategoryRoute(sectionSlug, typeSlug);

    if (!legacySlug) {
      return null;
    }

    return { canonicalSlug: legacySlug, shouldRedirect: true };
  }

  if (slugParts.length === 3) {
    const [parentSlug, sectionSlug, typeSlug] = slugParts;
    const legacySlug = resolveLegacyCategoryRoute(`${parentSlug}/${sectionSlug}`, typeSlug);

    if (!legacySlug) {
      return null;
    }

    return { canonicalSlug: legacySlug, shouldRedirect: true };
  }

  return null;
}

function CategoryStoryCard({ story }) {
  return (
    <article className="category-story-card">
      <a href={getStoryHref(story)}>
        <StoryImage className="category-story-image" src={story.thumbnail} alt={story.title} />
        <div className="category-story-copy">
          <p className="category-story-meta">{getStoryMeta(story)}</p>
          <h2>{story.title}</h2>
          <p className="category-story-date">{story.post_date}</p>
        </div>
      </a>
    </article>
  );
}

export async function generateMetadata({ params }) {
  const resolved = resolveCategorySlug(params.slug);
  const title = resolved ? getCategoryBySlug(resolved.canonicalSlug)?.name || "Category" : "Category";

  return {
    title,
    description: `${title} - AMS Infotainment`
  };
}

export default async function CategoryPage({ params, searchParams }) {
  const resolved = resolveCategorySlug(params.slug);

  if (!resolved) {
    notFound();
  }

  if (resolved.shouldRedirect) {
    redirect(`/category/${resolved.canonicalSlug}`);
  }

  const categoryConfig = getCategoryBySlug(resolved.canonicalSlug);
  const categoryId = categoryConfig?.id;

  if (!categoryId) {
    notFound();
  }

  const pageNo = Math.max(1, Number(searchParams?.page) || 1);
  const { articles: stories } = await getArticlesByCategory(categoryId, pageNo, PAGE_SIZE);
  const categoryMeta = getCategoryMetaFromStories(resolved.canonicalSlug, stories);
  const categoryTitle = categoryMeta?.name || categoryConfig?.name || resolved.canonicalSlug;
  const basePath = `/category/${resolved.canonicalSlug}`;

  return (
    <main className="category-page">
      <div className="container category-container">
        <nav className="category-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">ទំព័រដើម</a>
          <span>›</span>
          <span>{categoryTitle}</span>
        </nav>

        <header className="category-header">
          <h1>{categoryTitle}</h1>
          <p>{resolved.canonicalSlug}</p>
        </header>

        <section className="category-story-grid">
          {stories.map((story) => (
            <CategoryStoryCard key={story.id} story={story} />
          ))}
        </section>

        <nav className="category-pagination" aria-label="Pagination">
          {pageNo > 1 && (
            <a href={pageNo === 2 ? basePath : `${basePath}?page=${pageNo - 1}`} className="category-pagination-prev">
              ← មុន
            </a>
          )}
          {stories.length === PAGE_SIZE && (
            <a href={`${basePath}?page=${pageNo + 1}`} className="category-pagination-next">
              បន្ទាប់ →
            </a>
          )}
        </nav>
      </div>
    </main>
  );
}
