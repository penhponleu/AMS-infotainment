import { notFound, redirect } from "next/navigation";
import { getCategoryBySlug } from "../../lib/categories";

// The live site exposes top-level category pages without the /category/ prefix
// (e.g. /entertainment-news, /life-style). Map those to the canonical listing route.
const ROOT_CATEGORY_SLUGS = {
  "life-style": "life-style-news"
};

export default function RootCategoryPage({ params }) {
  const canonicalSlug = ROOT_CATEGORY_SLUGS[params.category] || params.category;

  if (!getCategoryBySlug(canonicalSlug)) {
    notFound();
  }

  redirect(`/category/${canonicalSlug}`);
}
