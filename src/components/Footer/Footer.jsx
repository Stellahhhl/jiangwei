import styles from './Footer.module.css'

const LINKS = [
  { href: '#materials', label: '产品' },
  { href: '#technology', label: '科技' },
  { href: '#heritage', label: '非遗' },
  { href: '#story', label: '品牌' },
  { href: '#business', label: '商业' },
  { href: '#contact', label: '联系' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img src={import.meta.env.BASE_URL + 'logo.png'} alt="匠卫 logo" className={styles.logo} />
          <div>
            <p className={styles.name}>匠卫</p>
            <p className={styles.tagline}>重新定义口腔卫生的最后一厘米。</p>
          </div>
        </div>

        <nav className={styles.links} aria-label="页脚导航">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <p className={styles.copy}>© 2026 匠卫 Jianwei. 非遗抑菌 · 紫外消杀多功能漱口杯</p>
    </footer>
  )
}
