import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import BlogCard from '../components/BlogCard/BlogCard'
import { blogPosts } from '../data/blogPosts'
import styles from './Blog.module.css'

const tags = ['All', 'Equity', 'Mutual Funds', 'Economy', 'Beginner']

export default function Blog() {
  const [activeTag, setActiveTag] = useState('All')
  const gridRef = useRef(null)
  const firstRenderRef = useRef(true)

  const filtered =
    activeTag === 'All' ? blogPosts : blogPosts.filter((p) => p.tag === activeTag)

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false
      return
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return
    const tween = gsap.fromTo(
      gridRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    )
    return () => tween.kill()
  }, [activeTag])

  return (
    <main>
      <Navbar />

      <section className={styles.header}>
        <h1>The LeafGains Journal</h1>
        <p>Finance, but we try to keep it human</p>
        <div className={styles.tabs}>
          {tags.map((tag) => (
            <button
              key={tag}
              className={`${styles.tab} ${activeTag === tag ? styles.tabActive : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.grid} ref={gridRef}>
        {filtered.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </section>

      <Footer />
    </main>
  )
}
