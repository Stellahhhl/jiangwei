import { useEffect, useRef, useState } from 'react'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <div className={styles.inner}>
        <a href="#top" className={styles.brand} onClick={() => setMenuOpen(false)}>
          <img src={import.meta.env.BASE_URL + 'logo.png'} alt="匠卫 logo" className={styles.logo} />
          <span className={styles.brandName}>匠卫</span>
        </a>

        <button
          ref={menuButton}
          className={styles.menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '收起' : '菜单'}
        </button>

        <nav id="primary-navigation" className={`${styles.links} ${menuOpen ? styles.open : ''}`} aria-label="主导航">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={styles.link} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className={styles.cta} onClick={() => setMenuOpen(false)}>
          立即体验
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  )
}
