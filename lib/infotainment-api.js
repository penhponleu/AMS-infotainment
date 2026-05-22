import {
  getCategoryFallbackMeta,
  getCategoryIdBySlug as getMappedCategoryIdBySlug,
  infotainmentCategories
} from "./categories";

const trendingFallback = [
  {
    id: 216984,
    title: "បវរកញ្ញាម្នាក់ទៀតហើយ យកឈុតស្បៃខ្មែរ ទៅដើរបង្ហាញតាមផ្លូវ នៅបរទេស",
    categories: [
      { id: 957, name: "ព័ត៌មានកម្សាន្ត", slug: "entertainment-news" },
      { id: 959, name: "សង្គមសិល្បៈ", slug: "entertainment-celebrity-news" },
      { id: 6913, name: "ព្រឹត្តិការណ៍", slug: "all-news" }
    ],
    category: "entertainment-news",
    slug: "in-leakana-wearing-sbai-khmer-at-veitnam",
    post_date: "5ម៉ោងមុន",
    thumbnail: "https://s3.ams.com.kh/infotainment/2026/05/33.jpg",
    description: "កញ្ញា អ៊ិន លក្ខិណា បាន​នាំ​យក​ឈុត​ស្បៃ​ខ្មែរ ដែល​ជា​កេរដំណែល​បន្សល់​ទុក​តាំង​ពី​ដូនតា​ទៅ​បង្ហាញ​នៅ​ប្រទេស​វៀតណាម។"
  },
  {
    id: 216965,
    title: "ប្រាសាទអង្គរវត្ត ស្ថិតក្នុង TOP10 នៃតំបន់បេតិកភណ្ឌពិភពលោកស្អាតបំផុតរបស់អង្គការយូណេស្កូ",
    categories: [
      { id: 958, name: "ព័ត៌មានរសនិយម", slug: "life-style-news" },
      { id: 970, name: "ទេសចរណ៍", slug: "life-style-travel-news" },
      { id: 6913, name: "ព្រឹត្តិការណ៍", slug: "all-news" }
    ],
    category: "life-style-news",
    slug: "angkorwat-become-top-10-most-beautiful-unesco-world-heritage-sites-in-asia",
    post_date: "6ម៉ោងមុន",
    thumbnail: "https://s3.ams.com.kh/infotainment/2026/05/Untitled-1-14.jpg",
    description: "ដំណឹង​រីករាយ​សម្រាប់​កម្ពុជា ខណៈប្រាសាទ​អង្គរវត្តមិន​ត្រឹម​ជា​សម្បត្តិ​បេតិកភណ្ឌ​ពិភពលោក។"
  },
  {
    id: 216963,
    title: "អនុវត្តទម្លាប់ងាយៗជាប្រចាំ ជះផលល្អដល់សុខភាពជាងការតាមឱ្យទាន់ Trend មួយគ្រា",
    categories: [
      { id: 958, name: "ព័ត៌មានរសនិយម", slug: "life-style-news" },
      { id: 967, name: "សុខភាពនិងសម្រស់", slug: "life-style-health-and-beauty-news" },
      { id: 6913, name: "ព្រឹត្តិការណ៍", slug: "all-news" }
    ],
    category: "life-style-news",
    slug: "practicing-healthy-habits-regularly-is-better-than-following-trends",
    post_date: "1ថ្ងៃមុន",
    thumbnail: "https://s3.ams.com.kh/infotainment/2026/05/relax-2.png",
    description: "សុខភាពល្អ គឺជាអ្វីដែលមនុស្សជាច្រើនតែប៉ងចង់បាន។"
  },
  {
    id: 216947,
    title: "អ្នកគ្រូ ឃឹម លក្ខិណា៖ សីលធម៌ និងសុជីវធម៌អនឡាញបច្ចុប្បន្នពិតជាសំខាន់យ៉ាងខ្លាំងសម្រាប់ក្មេងៗជំនាន់ក្រោយ",
    categories: [
      { id: 956, name: "បំណិនជីវិត", slug: "life-style-life-tips-news" },
      { id: 958, name: "ព័ត៌មានរសនិយម", slug: "life-style-news" },
      { id: 6913, name: "ព្រឹត្តិការណ៍", slug: "all-news" }
    ],
    category: "life-style-life-tips-news",
    slug: "teacher-khoem-leakhena-online-netiquette-is-really-important-for-the-next-generation",
    post_date: "2ថ្ងៃមុន",
    thumbnail: "https://s3.ams.com.kh/infotainment/2026/05/Thumbnail-2-2.png",
    description: "នាពេលបច្ចុប្បន្នពិភពលោកបាន និងកំពុងដើរទៅរកភាពជឿនលឿននៃបច្ចេកវិទ្យាខ្លាំង។"
  },
  {
    id: 216914,
    title: "ក្រុមហ៊ុនផលិតនំ Calbee ប្តូរមកប្រើកញ្ចប់ពណ៌សខ្មៅ ដោយសារសង្គ្រាមអ៊ីរ៉ង់ជះឥទ្ធិពលលើការផ្គត់ផ្គង់ទឹកថ្នាំ",
    categories: [
      { id: 957, name: "ព័ត៌មានកម្សាន្ត", slug: "entertainment-news" },
      { id: 963, name: "ព័ត៌មានកម្សាន្តប្លែកៗ", slug: "entertainment-strange-news" },
      { id: 6913, name: "ព្រឹត្តិការណ៍", slug: "all-news" }
    ],
    category: "entertainment-news",
    slug: "calbee-switches-to-black-and-white-packaging-as-iran-war-affects-ink-supply",
    post_date: "3ថ្ងៃមុន",
    thumbnail: "https://s3.ams.com.kh/infotainment/2026/05/calbee-1.png",
    description: "ក្រុមហ៊ុនផលិតនំយក្សរបស់ជប៉ុន Calbee បានប្រកាសថា ខ្លួននឹងផ្លាស់ប្តូរទៅប្រើប្រាស់កញ្ចប់វេចខ្ចប់ពណ៌សខ្មៅជាបណ្តោះអាសន្ន។"
  },
  {
    id: 216900,
    title: "CAMBODIA SPORT+ ចុះ MOU ជាមួយ Neak Running Club និង GRC Run Club",
    categories: [
      { id: 958, name: "ព័ត៌មានរសនិយម", slug: "life-style-news" },
      { id: 967, name: "សុខភាពនិងសម្រស់", slug: "life-style-health-and-beauty-news" },
      { id: 6913, name: "ព្រឹត្តិការណ៍", slug: "all-news" }
    ],
    category: "life-style-news",
    slug: "cambodia-sport-signs-mou-with-neak-running-club-and-grc-run-club",
    post_date: "4ថ្ងៃមុន",
    thumbnail: "https://s3.ams.com.kh/infotainment/2026/05/Thumbnail-1-2.png",
    description: "ក្នុងគោលបំណងលើកកម្ពស់សុខុមាលភាព និងជំរុញឱ្យប្រជាជនកម្ពុជាគ្រប់វ័យងាកមកស្រឡាញ់ការលេងកីឡា។"
  }
];

export function buildInfoApiBase() {
  const base =
    process.env.INFO_API_BASE ||
    process.env.NEXT_PUBLIC_INFO_API_BASE ||
    process.env.NEXT_PUBLIC_SITE_URL;

  return base ? base.replace(/\/$/, "") : null;
}

export function buildArticlesUrl(pageSize = 5, pageNo = 1) {
  const base = buildInfoApiBase();
  if (!base) return null;
  return `${base}/wp-json/wp/v2/web/get-articles?page_no=${pageNo}&page_size=${pageSize}`;
}

export function buildCategoryArticlesUrl(categoryId, pageSize = 5, pageNo = 1) {
  const base = buildInfoApiBase();
  if (!base) return null;

  const normalizedCategoryId = String(categoryId ?? "").match(/\d+/)?.[0];

  if (!normalizedCategoryId) {
    return `${base}/wp-json/wp/v2/web/get-articles?page_no=${pageNo}&page_size=${pageSize}`;
  }

  return `${base}/wp-json/wp/v2/web/get-articles?page_no=${pageNo}&page_size=${pageSize}&category_id=${normalizedCategoryId}`;
}

export function buildTvShowEpisodesUrl(tvShowId) {
  const base = buildInfoApiBase();
  const normalizedTvShowId = String(tvShowId ?? "").match(/\d+/)?.[0];

  if (!base || !normalizedTvShowId) return null;

  return `${base}/wp-json/wp/v2/list-episode-tvshow?tv_show_id=${normalizedTvShowId}`;
}

export function buildTvShowsUrl(pageSize = 10) {
  const base = buildInfoApiBase();
  const normalizedPageSize = Number(pageSize) || 10;

  if (!base) return null;

  return `${base}/wp-json/wp/v2/tv_show?per_page=${normalizedPageSize}&_embed=wp:featuredmedia`;
}

function buildPostBySlugUrl(slug) {
  const base = buildInfoApiBase();
  if (!base || !slug) return null;
  return `${base}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed`;
}

function sortStoriesDescending(stories = []) {
  return [...stories].sort((left, right) => (Number(right?.id) || 0) - (Number(left?.id) || 0));
}

function stripHtml(html = "") {
  return String(html).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeStory(article) {
  const embeddedTermGroups = Array.isArray(article?._embedded?.["wp:term"]) ? article._embedded["wp:term"] : [];
  const embeddedTerms = embeddedTermGroups.flatMap((group) => (Array.isArray(group) ? group : []));
  const embeddedCategories = embeddedTerms
    .filter((item) => item?.taxonomy === "category")
    .map((item) => ({
      id: item?.id,
      name: item?.name || "",
      slug: item?.slug || ""
    }));

  const normalizedCategories = Array.isArray(article?.categories)
    ? article.categories.map((item) => ({
        id: item?.id,
        name: item?.name || "",
        slug: item?.slug || ""
      }))
    : embeddedCategories;

  const author = article?._embedded?.author?.[0];
  const title = String(article?.title?.rendered ?? article?.title ?? "");
  const excerpt = String(article?.excerpt?.rendered ?? article?.excerpt ?? "");
  const description = String(article?.description ?? stripHtml(excerpt) ?? "");
  const content = String(article?.content?.rendered ?? article?.content ?? "");

  return {
    ...article,
    id: Number(article?.id) || 0,
    title,
    slug: String(article?.slug ?? article?.id ?? ""),
    category:
      article?.category ||
      normalizedCategories.find((item) => item.slug && item.slug !== "all-news")?.slug ||
      normalizedCategories[0]?.slug ||
      "article",
    thumbnail:
      article?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      article?.featured_media_url ||
      article?.thumbnail ||
      "",
    categories: normalizedCategories,
    description,
    excerpt: stripHtml(excerpt),
    content,
    post_date: String(article?.post_date ?? article?.date ?? ""),
    authorName: String(author?.name ?? ""),
    authorDescription: String(author?.description ?? ""),
    authorAvatar: author?.avatar_urls?.["96"] || author?.avatar_urls?.["48"] || ""
  };
}

async function fetchStoriesFromUrl(url) {
  const response = await fetch(url, {
    next: { revalidate: 300 },
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch stories: ${response.status}`);
  }

  const payload = await response.json();
  const items = Array.isArray(payload) ? payload : payload?.data;
  const articles = Array.isArray(items) ? items.map(normalizeStory) : [];

  return {
    articles,
    total: Number(payload?.total) || articles.length,
    total_page: Number(payload?.total_page) || 1,
    page: Number(payload?.page) || 1,
    per_page: Number(payload?.per_page) || articles.length
  };
}

async function fetchJson(url) {
  const response = await fetch(url, {
    next: { revalidate: 300 },
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch JSON: ${response.status}`);
  }

  return response.json();
}

function normalizeEpisode(item) {
  const title = String(item?.title?.rendered ?? item?.title ?? "");
  const episodeNumber =
    String(item?.episode_number ?? item?.episode ?? item?.meta?.episode_number ?? "").trim();

  return {
    id: Number(item?.id) || 0,
    title,
    episode: episodeNumber ? `E${episodeNumber}` : "",
    episodeNumber,
    href: String(item?.permalink ?? item?.link ?? "#"),
    image:
      item?.post_thumbnail ||
      item?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      item?.thumbnail ||
      ""
  };
}

function normalizeTvShow(item) {
  return {
    id: Number(item?.id) || 0,
    slug: String(item?.slug ?? ""),
    title: String(item?.title?.rendered ?? item?.title ?? ""),
    href: String(item?.link ?? "#"),
    image: item?._embedded?.["wp:featuredmedia"]?.[0]?.source_url || ""
  };
}

async function fetchPostBySlug(slug) {
  const url = buildPostBySlugUrl(slug);
  if (!url) return null;

  const response = await fetch(url, {
    next: { revalidate: 300 },
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch post by slug: ${response.status}`);
  }

  const payload = await response.json();
  const items = Array.isArray(payload) ? payload : [];

  return items.length ? normalizeStory(items[0]) : null;
}

export async function getTrendingStories(pageSize = 5) {
  const url = buildArticlesUrl(pageSize, 1);
  if (!url) return sortStoriesDescending(trendingFallback).slice(0, pageSize);

  try {
    const { articles } = await fetchStoriesFromUrl(url);
    return articles.length ? sortStoriesDescending(articles).slice(0, pageSize) : sortStoriesDescending(trendingFallback).slice(0, pageSize);
  } catch {
    return sortStoriesDescending(trendingFallback).slice(0, pageSize);
  }
}

function matchStoryByRoute(stories, category, slug) {
  const exactMatch = stories.find((article) => article.slug === slug && article.category === category);
  if (exactMatch) return exactMatch;
  return stories.find((article) => article.slug === slug) || null;
}

export function getStoryMeta(article) {
  return (article?.categories || [])
    .slice(0, 3)
    .map((item) => item?.name)
    .filter(Boolean)
    .join(", ");
}

export function getStoryHref(article) {
  if (!article?.slug) return "#";
  const canonicalCategorySlug =
    getCategoryFallbackMeta(article?.category)?.slug ||
    article?.categories?.find((item) => item?.slug && item.slug !== "all-news")?.slug ||
    article?.categories?.[0]?.slug ||
    article?.category;

  return canonicalCategorySlug ? `/${canonicalCategorySlug}/${article.slug}` : `/${article.slug}`;
}



function parseRelativeDayOffset(postDate = "") {
  const value = String(postDate).trim();
  if (!value) return 0;
  if (value.includes("ម៉ោងមុន") || value.includes("នាទីមុន") || value.includes("វិនាទីមុន")) return 0;

  const dayMatch = value.match(/(\d+)\s*ថ្ងៃមុន/);
  if (dayMatch) return Number(dayMatch[1]) || 0;

  return 0;
}

export function partitionStoriesByRelativeDate(stories, perBucket = 5) {
  const buckets = {
    today: [],
    yesterday: [],
    beforeYesterday: []
  };

  for (const story of stories) {
    const offset = parseRelativeDayOffset(story?.post_date);

    if (offset <= 0) {
      buckets.today.push(story);
    } else if (offset === 1) {
      buckets.yesterday.push(story);
    } else {
      buckets.beforeYesterday.push(story);
    }
  }

  for (const key of ["today", "yesterday", "beforeYesterday"]) {
    if (buckets[key].length < perBucket) {
      const fillers = stories.filter((story) => !buckets[key].includes(story)).slice(0, perBucket - buckets[key].length);
      buckets[key] = [...buckets[key], ...fillers].slice(0, perBucket);
    } else {
      buckets[key] = buckets[key].slice(0, perBucket);
    }
  }

  return buckets;
}

export const categorySlugMap = Object.fromEntries(infotainmentCategories.map((category) => [category.slug, category.id]));
const categoryNameMap = Object.fromEntries(infotainmentCategories.map((category) => [category.name, category.id]));

export const ALL_NEWS_CATEGORY_ID = categorySlugMap["all-news"];

export function getCategoryIdBySlug(categorySlug) {
  return getMappedCategoryIdBySlug(categorySlug);
}

export function getCategoryMetaFromStories(categorySlug, stories = []) {
  for (const story of stories) {
    const matchedCategory = (story?.categories || []).find((category) => category?.slug === categorySlug);
    if (matchedCategory?.slug || matchedCategory?.name) return matchedCategory;
  }

  return getCategoryFallbackMeta(categorySlug);
}

function getCategoryIdByValue(value) {
  if (!value) return null;

  return categorySlugMap[value] || categoryNameMap[value] || null;
}

function resolveCategoryValue(categoryInput) {
  if (typeof categoryInput === "object" && categoryInput !== null) {
    if (categoryInput.slug) return getCategoryIdByValue(categoryInput.slug);
    if (categoryInput.name) return getCategoryIdByValue(categoryInput.name);
    if (categoryInput.title) return getCategoryIdByValue(categoryInput.title);
    if (categoryInput.id) return categoryInput.id;
  }

  if (typeof categoryInput === "string" && /\D/.test(categoryInput)) {
    return getCategoryIdByValue(categoryInput);
  }

  return categoryInput;
}

export async function getStoriesByCategory(categoryInput, pageSize = 5) {
  const resolvedCategoryId = resolveCategoryValue(categoryInput);
  const url = buildCategoryArticlesUrl(resolvedCategoryId, pageSize, 1);
  if (!url) return sortStoriesDescending(trendingFallback).slice(0, pageSize);

  try {
    const { articles } = await fetchStoriesFromUrl(url);
    return articles.length ? sortStoriesDescending(articles).slice(0, pageSize) : sortStoriesDescending(trendingFallback).slice(0, pageSize);
  } catch {
    return sortStoriesDescending(trendingFallback).slice(0, pageSize);
  }
}

export async function getArticlesByCategory(categoryInput, pageNo = 1, pageSize = 5) {
  const resolvedCategoryId = resolveCategoryValue(categoryInput);
  const url = buildCategoryArticlesUrl(resolvedCategoryId, pageSize, pageNo);

  if (!url) {
    return { articles: sortStoriesDescending(trendingFallback).slice(0, pageSize), total: 0, total_page: 0 };
  }

  try {
    const { articles, total, total_page, page, per_page } = await fetchStoriesFromUrl(url);
    return {
      articles: articles.length ? articles : sortStoriesDescending(trendingFallback).slice(0, pageSize),
      total,
      total_page,
      page,
      per_page
    };
  } catch {
    return { articles: sortStoriesDescending(trendingFallback).slice(0, pageSize), total: 0, total_page: 0 };
  }
}

export async function getArticleBySlug(category, slug) {
  try {
    const post = await fetchPostBySlug(slug);
    if (post && (!category || post.category === category || post.categories.some((item) => item.slug === category))) {
      return post;
    }
  } catch {
    // Fall back to list endpoints when the direct WordPress post lookup is unavailable.
  }

  const currentCategoryId = category ? getMappedCategoryIdBySlug(category) : null;

  if (currentCategoryId) {
    const currentCategoryStories = await getStoriesByCategory(currentCategoryId, 50);
    const currentCategoryMatch = matchStoryByRoute(currentCategoryStories, category, slug);
    if (currentCategoryMatch) return currentCategoryMatch;
  }

  const allNewsStories = await getStoriesByCategory(ALL_NEWS_CATEGORY_ID, 50);
  const allNewsMatch = matchStoryByRoute(allNewsStories, category, slug);
  if (allNewsMatch) return allNewsMatch;

  const stories = await getTrendingStories(20);
  return matchStoryByRoute(stories, category, slug);
}

export async function getLatestNewsTabGroups(pageSize = 5) {
  const storyPool = await getStoriesByCategory(ALL_NEWS_CATEGORY_ID, Math.max(pageSize * 10, 50));
  return partitionStoriesByRelativeDate(storyPool, pageSize);
}

export async function getSectionArticles(categoryId, pageSize = 4, pageNo = 1) {
  const url = buildCategoryArticlesUrl(categoryId, pageSize, pageNo);
  if (!url) return sortStoriesDescending(trendingFallback).slice(0, pageSize);
  try {
    const { articles } = await fetchStoriesFromUrl(url);
    return articles.length ? articles : sortStoriesDescending(trendingFallback).slice(0, pageSize);
  } catch {
    return sortStoriesDescending(trendingFallback).slice(0, pageSize);
  }
}

function formatPostDate(isoDate) {
  const match = String(isoDate ?? "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : "";
}

// The custom get-articles endpoint only returns relative dates ("1ខែមុន").
// The standard WP posts endpoint exposes the absolute date by article id.
async function attachPublishDates(articles = []) {
  const base = buildInfoApiBase();
  const uniqueIds = [...new Set(articles.map((article) => Number(article?.id)).filter(Boolean))];
  if (!base || !uniqueIds.length) return articles;

  const url = `${base}/wp-json/wp/v2/posts?include=${uniqueIds.join(",")}&per_page=${uniqueIds.length}&_fields=id,date`;

  try {
    const posts = await fetchJson(url);
    if (!Array.isArray(posts)) return articles;
    const dateMap = new Map(posts.map((post) => [Number(post?.id), formatPostDate(post?.date)]));
    return articles.map((article) => ({
      ...article,
      publishDate: dateMap.get(Number(article?.id)) || ""
    }));
  } catch {
    return articles;
  }
}

export async function getDatedSectionArticles(categoryId, pageSize = 4, pageNo = 1) {
  const articles = await getSectionArticles(categoryId, pageSize, pageNo);
  return attachPublishDates(articles);
}

export async function getTvShowEpisodes(tvShowId) {
  const url = buildTvShowEpisodesUrl(tvShowId);
  if (!url) return [];

  try {
    const payload = await fetchJson(url);
    const items = Array.isArray(payload) ? payload : payload?.data;
    return Array.isArray(items) ? items.map(normalizeEpisode).filter((item) => item.title) : [];
  } catch {
    return [];
  }
}

export async function getTvShows(pageSize = 10) {
  const url = buildTvShowsUrl(pageSize);
  if (!url) return [];

  try {
    const payload = await fetchJson(url);
    const items = Array.isArray(payload) ? payload : payload?.data;
    return Array.isArray(items) ? items.map(normalizeTvShow).filter((item) => item.title) : [];
  } catch {
    return [];
  }
}

const movieTones = ["lime", "amber", "purple", "orange", "yellow", "red", "violet", "rose"];

export function buildMoviesUrl(pageSize = 12) {
  const base = buildInfoApiBase();
  const normalizedPageSize = Number(pageSize) || 12;
  if (!base) return null;
  return `${base}/wp-json/wp/v2/movie?per_page=${normalizedPageSize}&_fields=id,slug,link,date,title,featured_media`;
}

function buildMediaIncludeUrl(mediaIds = []) {
  const base = buildInfoApiBase();
  const uniqueIds = [...new Set(mediaIds.map(Number).filter(Boolean))];
  if (!base || !uniqueIds.length) return null;
  return `${base}/wp-json/wp/v2/media?include=${uniqueIds.join(",")}&per_page=${uniqueIds.length}&_fields=id,source_url`;
}

function normalizeMovie(post, mediaMap, index) {
  const date = String(post?.date ?? "");
  return {
    id: Number(post?.id) || 0,
    slug: String(post?.slug ?? ""),
    href: String(post?.link ?? "#"),
    title: String(post?.title?.rendered ?? post?.title ?? ""),
    year: date.slice(0, 4),
    image: mediaMap.get(Number(post?.featured_media)) || "",
    tone: movieTones[index % movieTones.length]
  };
}

// Slim two-call pattern: never use ?_embed on the movie endpoint — it bloats the
// response past Next.js's 2MB fetch-cache limit. Media URLs are fetched separately.
export async function getMovies(pageSize = 12) {
  const url = buildMoviesUrl(pageSize);
  if (!url) return [];

  try {
    const posts = await fetchJson(url);
    if (!Array.isArray(posts) || !posts.length) return [];

    const mediaMap = new Map();
    const mediaUrl = buildMediaIncludeUrl(posts.map((post) => post?.featured_media));

    if (mediaUrl) {
      try {
        const media = await fetchJson(mediaUrl);
        if (Array.isArray(media)) {
          for (const item of media) {
            if (item?.id) mediaMap.set(Number(item.id), item.source_url || "");
          }
        }
      } catch {
        // Media batch failed; movies still render, just without thumbnails.
      }
    }

    return posts.map((post, index) => normalizeMovie(post, mediaMap, index));
  } catch {
    return [];
  }
}

export { trendingFallback };
