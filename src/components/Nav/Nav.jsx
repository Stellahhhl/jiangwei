import { useEffect, useState } from 'react'
import styles from './Nav.module.css'

const LINKS = [
  { href: '#materials', label: '产品' },
  { href: '#technology', label: '科技' },
  { href: '#heritage', label: '非遗' },
  { href: '#story', label: '品牌' },
  { href: '#business', label: '商业' },
  { href: '#contact', label: '联系' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>
          <img src={import.meta.env.BASE_URL + 'logo.png'} alt="匠卫 logo" className={styles.logo} />
          <span className={styles.brandName}>匠卫</span>
        </a>

        <nav className={styles.links} aria-label="主导航">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className={styles.cta}>
          立即体验
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  )
}
