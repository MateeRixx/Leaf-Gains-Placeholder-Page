import styles from './BlogCard.module.css'

const tagColors = {
  Beginner: '#C0C9B9',
  Equity: '#B0F49F',
  'Mutual Funds': '#C9A84C',
  Economy: '#F4EED6',
}

export default function BlogCard({ post }) {
  return (
    <article className={styles.card}>
      <span className={styles.tag} style={{ background: tagColors[post.tag] || 'var(--green-pale)' }}>
        {post.tag}
      </span>
      <h3 className={styles.title}>{post.title}</h3>
      <p className={styles.excerpt}>{post.excerpt}</p>
      <div className={styles.meta}>
        <span>{post.date}</span>
        <span>{post.readTime} min read</span>
      </div>
    </article>
  )
}
