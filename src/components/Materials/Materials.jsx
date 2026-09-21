import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import { IMAGES } from '../../data/images.js'
import styles from './Materials.module.css'

const MATERIALS = [
  {
    key: 'bamboo',
    name: '碳化竹',
    en: 'Carbon Bamboo',
    tagline: '自然 · 轻盈 · 日常',
    img: IMAGES.bamboo,
    fits: ['日常家庭', '年轻消费者', '首发产品'],
    highlight: false,
  },
  {
    key: 'porcelain',
    name: '德化白瓷',
    en: 'Dehua Porcelain',
    tagline: '温润 · 东方 · 雅致',
    img: IMAGES.porcelain,
    fits: ['品质生活', '家居空间', '礼赠'],
    highlight: true,
  },
  {
    key: 'tin',
    name: '传统锻锡',
    en: 'Tin Forging',
    tagline: '传统 · 手作 · 珍藏',
    img: IMAGES.tin,
    fits: ['非遗文化', '高端礼赠', '定制'],
    highlight: false,
  },
]

export default function Materials() {
  return (
    <section className={styles.section} id="materials">
      <div className="container">
        <SectionHead
          kicker="Choose Your Material"
          title="选择属于你的匠卫"
          sub="三种非遗材质，同一份健康科技。"
        />

        <div className={styles.grid}>
          {MATERIALS.map((m, i) => (
            <Reveal key={m.key} delay={i * 0.1} className={styles.cardWrap}>
              <article className={`${styles.card} ${m.highlight ? styles.highlight : ''}`}>
                <div className={styles.imgBox}>
                  <img src={m.img} alt={`匠卫 · ${m.name}`} className={styles.img} />
                </div>
                <div className={styles.body}>
                  <p className={styles.en}>{m.en}</p>
                  <h3 className={styles.name}>{m.name}</h3>
                  <p className={styles.tagline}>{m.tagline}</p>
                  <ul className={styles.fits}>
                    {m.fits.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
