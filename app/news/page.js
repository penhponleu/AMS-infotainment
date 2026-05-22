import Image from "next/image";
import Link from "next/link";

const DEFAULT_CATEGORY_ID = 6913;

function buildBaseUrl() {
  const envBase =
    process.env.INFO_API_BASE ||
    process.env.NEXT_PUBLIC_INFO_API_BASE ||
    process.env.NEXT_PUBLIC_SITE_URL;

  return (envBase || "https://your-site.com").replace(/\/$/, "");
}

async function getArticles(pageNo = 3, pageSize = 5, categoryId = DEFAULT_CATEGORY_ID) {
  const baseUrl = buildBaseUrl();
  const url = `${INFO}/wp-json/wp/v2/web/get-articles?page_no=${pageNo}&page_size=${pageSize}&category_id=${categoryId}`;

  const res = await fetch(url, {
    next: { revalidate: 60 }
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch articles: ${res.status}`);
  }

  const json = await res.json();
  const articles = Array.isArray(json) ? json : json.data ?? [];

  return articles.map((article) => ({
    id: Number(article.id),
    title: String(article.title?.rendered ?? article.title ?? ""),
    category: String(article.category ?? article.categories?.[0]?.slug ?? "article"),
    slug: String(article.slug ?? article.id ?? ""),
    imageUrl: String(
      article._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
        article.featured_media_url ??
        article.thumbnail ??
        "/placeholder.jpg"
    ),
    categories: Array.isArray(article._embedded?.["wp:term"]?.[0])
      ? article._embedded["wp:term"][0].map((item) => ({
          name: String(item.name ?? ""),
          slug: String(item.slug ?? "")
        }))
      : Array.isArray(article.categories)
        ? article.categories.map((item) => ({
            name: String(item.name ?? ""),
            slug: String(item.slug ?? "")
          }))
        : []
  }));
}

function stripHtml(html) {
  return String(html ?? "").replace(/<[^>]*>/g, "").trim();
}

export default async function NewsPage({ searchParams }) {
  const page = Number(searchParams?.page ?? 1) || 1;
  const articles = await getArticles(page);

  if (!articles.length) {
    return <p style={{ padding: "2rem", color: "#888" }}>គ្មានអត្ថបទ</p>;
  }

  if (process.env.NODE_ENV === "development") {
    articles.forEach((article) => {
      console.log(`[article] title="${stripHtml(article.title)}" slug="${article.slug}"`);
    });
  }

  const [hero, ...rest] = articles;

  return (
    <main style={{ background: "#111", minHeight: "100vh" }}>
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1px",
          background: "#222"
        }}
      >
        <ArticleCard article={hero} featured />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1px"
          }}
        >
          {rest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          padding: "1.5rem"
        }}
      >
        {page > 1 ? (
          <Link href={`?page=${page - 1}`} style={btnStyle}>
            ← មុន
          </Link>
        ) : null}
        <Link href={`?page=${page + 1}`} style={btnStyle}>
          បន្ទាប់ →
        </Link>
      </div>
    </main>
  );
}

function ArticleCard({ article, featured = false }) {
  const title = stripHtml(article.title);

  return (
    <Link
      href={`/${article.category}/${article.slug}`}
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#1a1a1a",
        color: "#f0f0f0",
        textDecoration: "none",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: featured ? "3/2" : "4/3"
        }}
      >
        <Image
          src={article.imageUrl}
          alt={title}
          fill
          sizes={featured ? "50vw" : "25vw"}
          style={{ objectFit: "cover" }}
          priority={featured}
          unoptimized
          draggable={false}
          onDragStart={(event) => event.preventDefault()}
        />
      </div>

      <div style={{ padding: "0.75rem 1rem 1rem" }}>
        {article.categories.map((category) => (
          <span
            key={category.slug || category.name}
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              color: "#e8c252",
              textTransform: "uppercase",
              marginRight: "0.5rem"
            }}
          >
            {category.name}
          </span>
        ))}

        <h2
          style={{
            fontSize: featured ? "1.05rem" : "0.88rem",
            lineHeight: 1.45,
            fontWeight: 600,
            margin: "0.4rem 0 0.25rem",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden"
          }}
        >
          {title}
        </h2>

        <code style={{ fontSize: "0.65rem", color: "#555" }}>{article.slug}</code>
      </div>
    </Link>
  );
}

const btnStyle = {
  background: "#333",
  color: "#fff",
  padding: "0.4rem 1.2rem",
  borderRadius: "4px",
  textDecoration: "none",
  fontSize: "0.9rem"
};
