import { useState, useEffect } from 'react'
import {
  fallbackFeatured,
  fallbackSidePosts,
  fallbackCards,
  fetchBlogs,
} from '../api/blogsApi.js'
import './Blog.css'

export default function Blog() {
  const [featured, setFeatured] = useState(fallbackFeatured)
  const [sidePosts, setSidePosts] = useState(fallbackSidePosts)
  const [cards, setCards] = useState(fallbackCards)

  useEffect(() => {
    let mounted = true
    Promise.all([
      fetchBlogs('featured'),
      fetchBlogs('side'),
      fetchBlogs('card'),
    ]).then(([featuredData, sideData, cardData]) => {
      if (mounted) {
        if (featuredData && featuredData.length > 0) {
          setFeatured(featuredData[0])
        }
        if (sideData && sideData.length > 0) {
          setSidePosts(sideData)
        }
        if (cardData && cardData.length > 0) {
          setCards(cardData)
        }
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="blog">
      <header className="blog__intro section--slate">
        <div className="container blog__intro-inner">
          <h1>Ohayo Blog</h1>
          <p>News and guidance for students on their way to studying in Japan.</p>
        </div>
      </header>

      <section className="blog__top section">
        <div className="blog__top-grid container">
          <article className="blog__featured">
            <img src={featured.image} alt="" />
            <h2>{featured.title}</h2>
            <p>{featured.body}</p>
          </article>

          <aside className="blog__side">
            {sidePosts.map((post) => (
              <article className="blog__side-post" key={post.title}>
                <img src={post.image} alt="" />
                <div>
                  <p className="blog__side-title">{post.title}</p>
                  <p className="blog__side-date">{post.date}</p>
                </div>
              </article>
            ))}
          </aside>
        </div>
      </section>

      <section className="blog__grid-section section section--muted">
        <div className="blog__grid container">
          {cards.map((card) => (
            <article className="blog__card" key={card.title}>
              <img src={card.image} alt="" />
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <p className="blog__card-date">{card.date}</p>
              <button type="button" className="blog__card-cta">
                Read more
                <svg width="10" height="8" viewBox="0 0 10 8" aria-hidden="true">
                  <path d="M1 4h7.5M6 1l3 3-3 3" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
