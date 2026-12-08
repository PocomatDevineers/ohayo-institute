
import { memo, useMemo } from 'react';
import { Link } from 'react-router-dom';

import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from '../components/UI/Card';

import { Badge } from '../components/UI/Badge';

import {
  Skeleton,
  EmptyState,
  ErrorState,
} from '../components/UI/Feedback';

import { Icon } from '../components/UI/Icon';
import { useBlogs } from '../hooks/queries/useInstituteQueries';

const BLOG_DETAILS_PATH = (blog) =>
  `/blog/${blog.slug || blog._id}`;

function getBlogDate(blog) {
  const date = new Date(
    blog?.createdAt || blog?.publishedAt || blog?.date || 0
  );

  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function formatBlogDate(blog) {
  const date = new Date(
    blog?.createdAt || blog?.publishedAt || blog?.date
  );

  if (Number.isNaN(date.getTime())) {
    return 'Recently published';
  }

  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function getBlogExcerpt(blog, maxLength = 180) {
  const body =
    blog?.shortDescription ||
    blog?.body ||
    blog?.description ||
    '';

  const plainText = String(body)
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[([^\]]+)\]\(.*?\)/g, '$1')
    .replace(/#{1,6}\s?/g, '')
    .replace(/[*_~`>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (plainText.length <= maxLength) {
    return plainText;
  }

  return `${plainText.slice(0, maxLength).trim()}...`;
}

function BlogImage({ src, alt, className = '' }) {
  return (
    <img
      src={src || '/images/blog-placeholder.webp'}
      alt={alt || 'Ohayo Educational Institute blog'}
      loading="lazy"
      decoding="async"
      className={className}
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = '/images/blog-placeholder.webp';
      }}
    />
  );
}

function BlogSectionHeading({
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red">
          {eyebrow}
        </p>
      )}

      <h2 className="font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function FeaturedBlogSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white p-4 shadow-sm sm:p-6">
      <Skeleton height={360} />

      <div className="mt-6 space-y-4">
        <Skeleton width="30%" height={16} />
        <Skeleton height={30} />
        <Skeleton height={18} />
        <Skeleton height={18} />
      </div>
    </div>
  );
}



function SidebarBlogSkeleton() {
  return (
    <div className="flex gap-4 rounded-2xl bg-white p-3 sm:p-4">
      <Skeleton width={100} height={100} />

      <div className="flex-1 space-y-3">
        <Skeleton height={18} />
        <Skeleton width="60%" height={14} />
      </div>
    </div>
  );
}



const Blog = memo(function Blog() {
  const {
    data: blogs = [],
    isLoading,
    isError,
    refetch,
  } = useBlogs();

  // Sort newest articles first without mutating React Query data.
  const sortedBlogs = useMemo(() => {
    if (!Array.isArray(blogs)) {
      return [];
    }

    return [...blogs].sort(
      (a, b) => getBlogDate(b) - getBlogDate(a)
    );
  }, [blogs]);

  // Automatically assign article positions.
  const featured = sortedBlogs[0] || null;
  const sideBlogs = sortedBlogs.slice(1, 3);
  const moreBlogs = sortedBlogs.slice(3);

  const sidebarCount = String(sideBlogs.length).padStart(2, '0');

  return (
    <main className="min-h-screen bg-ivory">
      {/* Page header */}
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="container-custom px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-5">
              Ohayo Journal
            </Badge>

            <h1 className="font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Stories, guidance &amp;
              <span className="block text-red">
                your Japan journey.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Explore helpful insights, student experiences, and
              practical guidance for preparing to study in Japan.
            </p>
          </div>
        </div>
      </section>

      {/* Featured article and sidebar */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Featured article */}
            <div className="min-w-0 lg:col-span-8">
              {isLoading ? (
                <FeaturedBlogSkeleton />
              ) : isError ? (
                <ErrorState
                  error="Unable to load blog articles."
                  onRetry={refetch}
                />
              ) : featured ? (
                <article className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:shadow-xl">
                  <Link
                    to={BLOG_DETAILS_PATH(featured)}
                    className="block"
                    aria-label={`Read ${featured.title}`}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                      <BlogImage
                        src={featured.image}
                        alt={featured.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                      />

                      <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
                        <Badge variant="navy">
                          Featured article
                        </Badge>
                      </div>
                    </div>
                  </Link>

                  <div className="p-5 sm:p-8 lg:p-10">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-red">
                        Latest story
                      </span>

                      <span className="h-1 w-1 rounded-full bg-slate-300" />

                      <time
                        dateTime={featured.createdAt || featured.date}
                        className="text-sm text-muted"
                      >
                        {formatBlogDate(featured)}
                      </time>
                    </div>

                    <Link to={BLOG_DETAILS_PATH(featured)}>
                      <CardTitle
                        as="h2"
                        className="mb-4 text-2xl leading-tight transition-colors group-hover:text-red sm:text-3xl lg:text-4xl"
                      >
                        {featured.title}
                      </CardTitle>
                    </Link>

                    <CardDescription className="max-w-3xl text-sm leading-7 sm:text-base">
                      {getBlogExcerpt(featured, 300)}
                    </CardDescription>

                    <div className="mt-7">
                      <Link
                        to={BLOG_DETAILS_PATH(featured)}
                        className="premium-button premium-button--primary inline-flex"
                      >
                        Read full article
                        <Icon name="arrowRight" size="sm" />
                      </Link>
                    </div>
                  </div>
                </article>
              ) : (
                <EmptyState
                  title="No articles published yet"
                  description="New stories and helpful guides will appear here."
                />
              )}
            </div>

            {/* Sidebar articles */}
            <aside className="min-w-0 lg:col-span-4">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-red">
                    From our journal
                  </p>

                  <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                    Previous stories
                  </h2>
                </div>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-muted">
                  {sidebarCount}
                </span>
              </div>

              <div className="flex flex-col gap-4">
                {isLoading ? (
                  Array.from({ length: 2 }).map((_, index) => (
                    <SidebarBlogSkeleton key={index} />
                  ))
                ) : isError ? (
                  <p className="rounded-xl bg-white p-4 text-sm text-muted">
                    Previous stories could not be loaded.
                  </p>
                ) : sideBlogs.length > 0 ? (
                  sideBlogs.map((post) => (
                    <Link
                      key={post._id || post.slug}
                      to={BLOG_DETAILS_PATH(post)}
                      className="group flex gap-4 rounded-2xl bg-white p-3 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-4"
                    >
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-28 sm:w-28">
                        <BlogImage
                          src={post.image}
                          alt={post.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-center">
                        <time
                          dateTime={post.createdAt || post.date}
                          className="mb-2 text-xs font-medium text-muted"
                        >
                          {formatBlogDate(post)}
                        </time>

                        <h3 className="line-clamp-3 text-sm font-bold leading-6 text-navy transition-colors group-hover:text-red sm:text-base">
                          {post.title}
                        </h3>

                       
                      </div>
                    </Link>
                  ))
                ) : (
                  <EmptyState
                    title="No previous stories"
                    description="More articles will be available soon."
                  />
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Remaining articles */}
      <section className="border-t border-border bg-white py-14 sm:py-20">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          

          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} height={360} />
              ))}
            </div>
          ) : isError ? (
            <ErrorState
              error="Unable to load more articles."
              onRetry={refetch}
            />
          ) : moreBlogs.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {moreBlogs.map((blog) => (
                <Card
                  key={blog._id || blog.slug}
                  hoverable
                  className="group h-full overflow-hidden rounded-2xl bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link
                    to={BLOG_DETAILS_PATH(blog)}
                    className="block overflow-hidden"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                      <BlogImage
                        src={blog.image}
                        alt={blog.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  <CardContent className="flex h-full flex-col p-5 sm:p-6">
                    <time
                      dateTime={blog.createdAt || blog.date}
                      className="mb-3 text-xs font-medium text-muted"
                    >
                      {formatBlogDate(blog)}
                    </time>

                    <Link to={BLOG_DETAILS_PATH(blog)}>
                      <CardTitle className="mb-3 line-clamp-2 text-2xl  leading-snug transition-colors group-hover:text-red">
                        {blog.title}
                      </CardTitle>
                    </Link>

                    <CardDescription className="line-clamp-3 text-sm leading-7">
                      {getBlogExcerpt(blog, 180)}
                    </CardDescription>

                    <div className="mt-auto pt-5">
                      <Link
                        to={BLOG_DETAILS_PATH(blog)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-red transition-colors hover:text-navy"
                      >
                        Read article
                        <Icon name="arrowRight" size="sm" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
          ""
          )}
        </div>
      </section>
    </main>
  );
});

export default Blog;
