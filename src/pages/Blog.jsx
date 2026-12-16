import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import { BLOG_POSTS } from "../data/blogPosts";
import { fetchBlogPosts, mergeBlogPosts } from "../api/blog";

export default function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [posts, setPosts] = useState(() => mergeBlogPosts([], BLOG_POSTS));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const result = await fetchBlogPosts();
      if (!active) return;
      if (result.ok && result.posts.length > 0) {
        setPosts(mergeBlogPosts(result.posts, BLOG_POSTS));
      } else {
        setPosts(mergeBlogPosts([], BLOG_POSTS));
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => [...new Set(posts.map((p) => p.category))].sort(),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchSearch =
        !search ||
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        post.category.toLowerCase().includes(search.toLowerCase());
      const matchCategory = !category || post.category === category;
      return matchSearch && matchCategory;
    });
  }, [posts, search, category]);

  return (
    <main>
      <PageSeo
        title="Blog | ResolveMeQ"
        description="Notes on MSP operations, identity automation, and trust. Reviewed journal posts only."
        path="/blog"
      />
      <Container className="max-w-3xl pt-8 pb-16 lg:pt-10 lg:pb-20">
        <p className="type-eyebrow mb-3">Journal</p>
        <h1 className="type-page-title">Field notes for MSP operators</h1>
        <p className="type-lede mt-5">
          Practical writing on routing, autonomy, and verification. Auto-drafted posts stay out of
          this list until reviewed.
        </p>

        <div className="mt-10 space-y-4">
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              placeholder="Search articles"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-11"
              aria-label="Search articles"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("")}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                category === ""
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:text-ink"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(category === cat ? "" : cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  category === cat
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="py-16 text-center text-sm text-muted">Loading articles…</p>
        ) : filteredPosts.length > 0 ? (
          <ul className="mt-6 divide-y divide-line">
            {filteredPosts.map((post) => (
              <li key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="group block py-10">
                  <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                    <time dateTime={post.isoDate}>{post.date}</time>
                    <span>{post.readTime}</span>
                    <span className="font-medium text-ink/80">{post.category}</span>
                  </div>
                  <h2 className="font-display text-2xl text-ink group-hover:text-brand">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    Read article
                    <FiArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-20 text-center">
            <p className="text-muted">No articles match your filters.</p>
            <button
              type="button"
              className="mt-3 text-sm font-medium text-brand hover:underline"
              onClick={() => {
                setSearch("");
                setCategory("");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </Container>
    </main>
  );
}
