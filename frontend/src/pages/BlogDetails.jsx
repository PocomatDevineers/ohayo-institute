
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useBlogDetail } from '../hooks/queries/useInstituteQueries'

const FALLBACK_IMAGE = '/images/blog-placeholder.jpg'

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function formatDate(value) {
  if (!value) return 'Date unavailable'

  const date = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? `${value}T12:00:00`
      : value
  )

  if (Number.isNaN(date.getTime())) return 'Date unavailable'

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function estimateReadingTime(content = '') {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

function createSlug(text = '') {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function getBlogContent(response) {
  return (
    response?.blog ??
    response?.data?.blog ??
    response?.data ??
    response
  )
}

function extractHeadings(markdown = '') {
  const headings = []
  const slugCounts = {}

  markdown.split('\n').forEach((line) => {
    const match = line.match(/^(#{2,3})\s+(.+)$/)
    if (!match) return

    const text = match[2]
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/`/g, '')
      .trim()

    const baseSlug = createSlug(text)
    const count = slugCounts[baseSlug] || 0

    slugCounts[baseSlug] = count + 1

    headings.push({
      text,
      level: match[1].length,
      id: count ? `${baseSlug}-${count}` : baseSlug,
    })
  })

  return headings
}

// --------------------------------------------------
// Small icons
// --------------------------------------------------

function Icon({ name, size = 18, className = '' }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': true,
  }

  const paths = {
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 10.7 6.8-4.4M8.6 13.3l6.8 4.4" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
      </>
    ),
    arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" />
        <path d="M4 5.5v15M8 7h8M8 11h8" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    spark: (
      <>
        <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
        <path d="m19 15 1 2.5 2.5 1-2.5 1L19 22l-1-2.5-2.5-1 2.5-1L19 15Z" />
      </>
    ),
  }

  return <svg {...common}>{paths[name]}</svg>
}

// --------------------------------------------------
// Loading state
// --------------------------------------------------

function BlogSkeleton() {
  return (
    <main className="min-h-screen animate-pulse bg-[#F7F7F4]">
      <div className="h-[430px] bg-[#193746]">
        <div className="mx-auto max-w-6xl px-5 pt-12">
          <div className="h-3 w-40 rounded bg-white/10" />
          <div className="mt-20 h-5 w-24 rounded-full bg-white/10" />
          <div className="mt-6 h-12 max-w-2xl rounded bg-white/10" />
          <div className="mt-4 h-12 max-w-xl rounded bg-white/10" />
          <div className="mt-8 h-4 w-64 rounded bg-white/10" />
        </div>
      </div>
      <div className="mx-auto -mt-12 max-w-6xl px-5">
        <div className="aspect-[16/7] rounded-3xl bg-slate-200" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_280px]">
          <div className="space-y-5">
            <div className="h-5 rounded bg-slate-200" />
            <div className="h-5 rounded bg-slate-200" />
            <div className="h-5 w-4/5 rounded bg-slate-200" />
            <div className="h-40 rounded-2xl bg-slate-200" />
          </div>
          <div className="h-72 rounded-2xl bg-slate-200" />
        </div>
      </div>
    </main>
  )
}

// --------------------------------------------------
// Error state
// --------------------------------------------------

function BlogError({ onRetry }) {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F7F7F4] px-5">
      <div className="max-w-md rounded-3xl border border-[#E8E5DC] bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-2xl font-bold text-red-500">
          !
        </div>

        <h1 className="mt-6 text-2xl font-bold text-[#193746]">
          Article unavailable
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-500">
          We couldn't load this article right now. Please try again or
          explore our other educational guides.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="rounded-full bg-[#193746] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#28566A]"
          >
            Try Again
          </button>

          <Link
            to="/blog"
            className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-[#193746] transition hover:bg-slate-50"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    </main>
  )
}

// --------------------------------------------------
// Reading progress
// --------------------------------------------------

function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight

      const nextProgress =
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0

      setProgress(Math.min(100, Math.max(0, nextProgress)))
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div
      className="fixed left-0 top-0 z-[100] h-[3px] w-full bg-transparent"
      aria-label="Article reading progress"
    >
      <div
        className="h-full bg-[#C9A45C] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

// --------------------------------------------------
// Table of contents
// --------------------------------------------------

function TableOfContents({ headings }) {
  const [activeHeading, setActiveHeading] = useState('')

  useEffect(() => {
    if (!headings.length) return

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          )

        if (visible.length) {
          setActiveHeading(visible[0].target.id)
        }
      },
      {
        rootMargin: '-110px 0px -65% 0px',
        threshold: 0,
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [headings])

  if (!headings.length) return null

  const navigateToHeading = (event, id) => {
    event.preventDefault()

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    setActiveHeading(id)
  }

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-2xl border border-[#E9E6DE] bg-white p-6 shadow-[0_8px_30px_rgba(25,55,70,0.04)]"
    >
      <div className="flex items-center gap-2">
        <span className="h-5 w-1 rounded-full bg-[#C9A45C]" />
        <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#193746]">
          In this article
        </h2>
      </div>

      <ul className="mt-6 space-y-1">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={heading.level === 3 ? 'pl-4' : ''}
          >
            <a
              href={`#${heading.id}`}
              onClick={(event) => navigateToHeading(event, heading.id)}
              className={`block rounded-lg border-l-2 px-3 py-2 text-[12px] leading-5 transition-all ${
                activeHeading === heading.id
                  ? 'border-[#C9A45C] bg-[#FAF7F0] font-semibold text-[#9A7335]'
                  : 'border-transparent text-slate-500 hover:border-[#D8C49D] hover:bg-[#FAFAF8] hover:text-[#193746]'
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// --------------------------------------------------
// Share actions
// --------------------------------------------------

function ShareButtons({ title }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return

    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const shareArticle = async () => {
    const shareData = {
      title,
      url: window.location.href,
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (error) {
        if (error.name !== 'AbortError') await copyLink()
      }
    } else {
      await copyLink()
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={shareArticle}
        className="inline-flex items-center gap-2 rounded-full bg-[#193746] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#28566A]"
      >
        <Icon name="share" size={15} />
        Share article
      </button>

      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-2 rounded-full border border-[#E5E2DA] bg-white px-4 py-2.5 text-xs font-semibold text-[#193746] transition hover:border-[#C9A45C] hover:bg-[#FAF8F3]"
      >
        <Icon name={copied ? 'check' : 'copy'} size={15} />
        {copied ? 'Link copied' : 'Copy link'}
      </button>
    </div>
  )
}

// --------------------------------------------------
// Markdown article
// --------------------------------------------------

function ArticleContent({ body, headings }) {
  const headingIndexes = useMemo(() => {
    const indexes = { h2: 0, h3: 0 }

    return {
      getId(level) {
        const key = `h${level}`
        const heading = headings.filter((item) => item.level === level)[
          indexes[key]
        ]

        indexes[key] += 1
        return heading?.id
      },
    }
  }, [headings])

  return (
    <div className="blog-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mb-7 mt-10 text-3xl font-bold leading-tight tracking-tight text-[#193746] first:mt-0 sm:text-4xl">
              {children}
            </h1>
          ),

          h2: ({ children }) => (
            <h2
              id={headingIndexes.getId(2)}
              className="mb-5 mt-14 scroll-mt-28 border-b border-[#EAE7DF] pb-4 text-[25px] font-bold leading-tight tracking-tight text-[#193746] sm:text-[30px]"
            >
              {children}
            </h2>
          ),

          h3: ({ children }) => (
            <h3
              id={headingIndexes.getId(3)}
              className="mb-4 mt-9 scroll-mt-28 text-xl font-bold leading-snug text-[#28566A] sm:text-[22px]"
            >
              {children}
            </h3>
          ),

          p: ({ children }) => (
            <p className="mb-6 text-[16px] leading-[1.95] text-[#5C6870] sm:text-[17px]">
              {children}
            </p>
          ),

          strong: ({ children }) => (
            <strong className="font-bold text-[#193746]">
              {children}
            </strong>
          ),

          em: ({ children }) => (
            <em className="text-[#52636B]">{children}</em>
          ),

          ul: ({ children }) => (
            <ul className="mb-8 ml-1 space-y-3 pl-5 text-[15px] leading-[1.9] text-[#5C6870] marker:text-[#C9A45C] sm:text-base">
              {children}
            </ul>
          ),

          ol: ({ children }) => (
            <ol className="mb-8 ml-1 list-decimal space-y-3 pl-5 text-[15px] leading-[1.9] text-[#5C6870] marker:font-bold marker:text-[#A17B39] sm:text-base">
              {children}
            </ol>
          ),

          li: ({ children }) => (
            <li className="pl-2">{children}</li>
          ),

          blockquote: ({ children }) => (
            <blockquote className="my-9 rounded-r-2xl border-l-4 border-[#C9A45C] bg-[#F8F6F0] px-6 py-6 text-[#52636B] sm:px-8">
              <div className="text-[16px] leading-[1.9] sm:text-lg">
                {children}
              </div>
            </blockquote>
          ),

          table: ({ children }) => (
            <div className="my-9 overflow-x-auto rounded-xl border border-[#E8E5DC]">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),

          thead: ({ children }) => (
            <thead className="bg-[#193746] text-white">
              {children}
            </thead>
          ),

          th: ({ children }) => (
            <th className="px-5 py-4 font-semibold">{children}</th>
          ),

          td: ({ children }) => (
            <td className="border-t border-[#EAE7DF] px-5 py-4 leading-7 text-[#5C6870]">
              {children}
            </td>
          ),

          tr: ({ children }) => (
            <tr className="even:bg-[#FAFAF8]">{children}</tr>
          ),

          a: ({ href, children }) => {
            const safeHref =
              href?.startsWith('https://') ||
              href?.startsWith('http://') ||
              href?.startsWith('mailto:') ||
              href?.startsWith('#')

            if (!safeHref) return <span>{children}</span>

            const external = href.startsWith('http')

            return (
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="font-semibold text-[#A17B39] underline decoration-[#C9A45C]/40 underline-offset-4 transition hover:text-[#193746]"
              >
                {children}
              </a>
            )
          },

          hr: () => <hr className="my-10 border-[#EAE7DF]" />,

          code: ({ children }) => (
            <code className="rounded-md bg-[#F2F0EA] px-1.5 py-1 font-mono text-[0.88em] text-[#9A7335]">
              {children}
            </code>
          ),
        }}
      >
        {body}
      </ReactMarkdown>
    </div>
  )
}

// --------------------------------------------------
// Main page
// --------------------------------------------------

export const BlogDetails = () => {
  const { id } = useParams()

  const {
    data: response,
    isLoading,
    isError,
    refetch,
  } = useBlogDetail(id)

  const blog = useMemo(
    () => getBlogContent(response),
    [response]
  )

  const body = typeof blog?.body === 'string' ? blog.body : ''

  const headings = useMemo(
    () => extractHeadings(body),
    [body]
  )

  const readingTime = useMemo(
    () => estimateReadingTime(body),
    [body]
  )

  useEffect(() => {
    if (!blog?.title) return

    const previousTitle = document.title
    document.title = `${blog.title} | Ohayo Educational Institute`

    return () => {
      document.title = previousTitle
    }
  }, [blog?.title])

  if (isLoading) return <BlogSkeleton />

  if (isError || !blog || !blog._id) {
    return <BlogError onRetry={refetch} />
  }

  const image = blog.image || FALLBACK_IMAGE
  const publishedDate = blog.date || blog.createdAt

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F8F5] text-[#193746]">
      <ReadingProgress />

      {/* ------------------------------------------
          HERO
      ------------------------------------------ */}

      <section className="relative isolate overflow-hidden bg-[#142F3C]">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-48 h-[520px] w-[520px] rounded-full border border-white/[0.06]" />
          <div className="absolute -right-20 -top-28 h-[380px] w-[380px] rounded-full border border-white/[0.06]" />
          <div className="absolute -bottom-48 left-[15%] h-[420px] w-[420px] rounded-full bg-[#C9A45C]/[0.06] blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(20,47,60,0.98),rgba(25,55,70,0.94)_55%,rgba(34,72,88,0.85))]" />
        </div>

        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-5 pt-7 sm:px-8 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/50"
          >
            <Link to="/" className="transition hover:text-[#D9B76E]">
              Home
            </Link>
            <span className="text-white/25">/</span>
            <Link to="/blog" className="transition hover:text-[#D9B76E]">
              Blog
            </Link>
            <span className="text-white/25">/</span>
            <span
              className="max-w-[220px] truncate text-white/85"
              aria-current="page"
            >
              {blog.title}
            </span>
          </nav>
        </div>

        {/* Hero content */}
        <div className="mx-auto max-w-5xl px-5 pb-28 pt-16 text-center sm:px-8 sm:pb-36 sm:pt-20 lg:pt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9B76E]/30 bg-[#D9B76E]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C77F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9B76E]" />
            {blog.type || 'Insights & Guides'}
          </div>

          <h1 className="mx-auto mt-7 max-w-4xl text-[34px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-5xl lg:text-[62px]">
            {blog.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
            Thoughtful insights, practical guidance and helpful information
            to support your educational journey.
          </p>

          {/* Author and metadata */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-xs text-white/65">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B76E]/40 bg-[#D9B76E]/15 text-sm font-bold text-[#E6C77F]">
                O
              </div>
              <div className="text-left">
                <p className="font-semibold text-white">
                  Ohayo Educational Institute
                </p>
                <p className="mt-0.5 text-[11px] text-white/45">
                  Editorial Team
                </p>
              </div>
            </div>

            <span className="hidden h-8 w-px bg-white/15 sm:block" />

            <div className="flex items-center gap-2">
              <Icon name="calendar" size={15} />
              <time dateTime={publishedDate}>
                {formatDate(publishedDate)}
              </time>
            </div>

            <span className="hidden h-8 w-px bg-white/15 sm:block" />

            <div className="flex items-center gap-2">
              <Icon name="clock" size={15} />
              <span>{readingTime} min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------
          FEATURED IMAGE
      ------------------------------------------ */}

      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-5 sm:-mt-24 sm:px-8 lg:px-10">
        <div className="group relative overflow-hidden rounded-2xl bg-[#E8E5DC] shadow-[0_24px_70px_rgba(18,43,55,0.18)] sm:rounded-[28px]">
          <div className="aspect-[16/8] sm:aspect-[16/7]">
            <img
              src={image}
              alt={blog.title}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]"
              fetchPriority="high"
              onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src = FALLBACK_IMAGE
              }}
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102D3A]/25 via-transparent to-transparent" />

          <div className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-md sm:bottom-6 sm:left-6">
            Ohayo Insights
          </div>
        </div>
      </section>

      {/* ------------------------------------------
          ARTICLE BODY
      ------------------------------------------ */}

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">

          {/* Main article */}
          <article className="min-w-0">
            {/* Intro label */}
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-9 bg-[#C9A45C]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A17B39]">
                The article
              </span>
            </div>

            <div className="rounded-2xl border border-[#EAE8E1] bg-white px-5 py-8 shadow-[0_10px_45px_rgba(25,55,70,0.035)] sm:rounded-3xl sm:px-9 sm:py-11 lg:px-12 lg:py-14">
              <ArticleContent body={body} headings={headings} />
            </div>

            {/* Share panel */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#E9E5DB] bg-white">
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-[#A17B39]">
                    <Icon name="spark" size={17} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                      Enjoyed this read?
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-[#193746]">
                    Share knowledge with others.
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Someone else might find this guide helpful too.
                  </p>
                </div>

                <ShareButtons title={blog.title} />
              </div>
            </div>

            {/* Back link */}
            <div className="mt-9">
              <Link
                to="/blog"
                className="group inline-flex items-center gap-3 text-sm font-bold text-[#A17B39] transition hover:text-[#193746]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E1D5] bg-white transition group-hover:border-[#C9A45C] group-hover:bg-[#F8F4EA]">
                  <span className="transition group-hover:-translate-x-1">
                    ←
                  </span>
                </span>
                Back to all articles
              </Link>
            </div>
          </article>

          {/* --------------------------------------
              SIDEBAR
          -------------------------------------- */}

          <aside className="space-y-6 lg:sticky lg:top-8">
            {/* Table of contents */}
            <TableOfContents headings={headings} />

            {/* Contact CTA */}
            <div className="relative isolate overflow-hidden rounded-2xl bg-[#193746] p-7 text-white shadow-[0_15px_40px_rgba(25,55,70,0.13)]">
              <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-40 w-40 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-28 w-28 rounded-full border border-white/10" />

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D9B76E]/25 bg-[#D9B76E]/10 text-[#E6C77F]">
                <Icon name="spark" size={23} />
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D9B76E]">
                Your next step
              </p>

              <h3 className="mt-3 text-2xl font-bold leading-tight">
                Turn your study abroad dream into a plan.
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/65">
                Get guidance with counselling, documentation, language
                preparation and your next steps.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D9B76E] px-5 py-3.5 text-sm font-bold text-[#193746] transition hover:-translate-y-0.5 hover:bg-[#E8CC8B]"
              >
                Talk to our team
                <Icon name="arrow" size={16} />
              </Link>

              <p className="mt-4 text-center text-[10px] text-white/40">
                We're here to help you move forward.
              </p>
            </div>

            {/* More articles */}
            <div className="rounded-2xl border border-[#E9E6DE] bg-white p-6">
              <div className="flex items-center gap-2">
                <Icon name="book" size={18} className="text-[#A17B39]" />
                <h3 className="text-sm font-bold text-[#193746]">
                  Keep exploring
                </h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Discover more educational guides, helpful resources and
                insights from the Ohayo team.
              </p>

              <Link
                to="/blog"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#A17B39] transition hover:gap-3 hover:text-[#193746]"
              >
                Explore all articles
                <Icon name="arrow" size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ------------------------------------------
          BOTTOM CTA
      ------------------------------------------ */}

      <section className="border-t border-[#EAE7DF] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-12 text-center sm:px-8 md:flex-row md:text-left lg:px-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A17B39]">
              Ohayo Educational Institute
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#193746] sm:text-3xl">
              Your future starts with the right guidance.
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-500">
              Let's take the next step in your educational journey.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#193746] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#193746]/10 transition hover:-translate-y-1 hover:bg-[#28566A]"
          >
            Get in touch
            <Icon name="arrow" size={17} />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default BlogDetails
