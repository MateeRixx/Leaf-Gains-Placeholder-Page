import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Navbar.module.css'

gsap.registerPlugin(ScrollTrigger)

const navLinks = ['Home', 'About', 'Blog', 'Contact']

export default function Navbar() {
  const navRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const nav = navRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!reduceMotion) {
      gsap.fromTo(
        nav,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      )
    }

    const updateScroll = () => nav.classList.toggle(styles.scrolled, window.scrollY > 10)
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: updateScroll,
      onRefresh: updateScroll,
    })
    updateScroll()

    return () => trigger.kill()
  }, [])

  return (
    <nav ref={navRef} className={styles.nav}>
      <a href="#home" className={styles.logo}>
        🌿 LeafGains
      </a>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {navLinks.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          </li>
        ))}
      </ul>

      <button className={styles.cta}>Get Started</button>

      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle navigation menu"
      >
        ☰
      </button>
    </nav>
  )
}
