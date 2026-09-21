import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import ImageSlot from '../ImageSlot/ImageSlot.jsx'
import { IMAGES } from '../../data/images.js'
import styles from './Heritage.module.css'

const CRAFTS = [
  {
    name: '德化白瓷',
    steps: ['泥土', '成型', '烧制', '白瓷'],
    img: IMAGES.craftPorcelain,
    label: '非遗工艺 · 德化白瓷（拉坯 / 烧制场景）',
  },
  {
    name: '传统锻锡',
    steps: ['锡材', '锻造', '成器'],
    img: IMAGES.craftTin,
    label: '非遗工艺 · 传统锡锻（锻打锡器场景）',
  },
  {
    name: '碳化竹',
    steps: ['竹材', '炭化', '成型'],
    img: IMAGES.craftBamboo,
    label: '非遗工艺 · 碳化竹（高温碳化场景）',
  },
]

export default function Heritage() {
  return (
    <section className={styles.section} id="heritage">
      <div className="container">
        <SectionHead
          kicker="Heritage"
          title="让传统，不止被看见"
          sub="非遗不是贴在表面的文化标签，而是进入产品内部的价值。"
        />

        <div className={styles.grid}>
          {CRAFTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1} className={styles.card}>
              <ImageSlot src={c.img} label={c.label} className={styles.slot} />
              <h3 className={styles.name}>{c.name}</h3>
              <div className={styles.steps}>
                {c.steps.map((s, j) => (
                  <span key={s} className={styles.step}>
                    {s}
                    {j < c.steps.length - 1 && <i className={styles.arrow}>→</i>}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.closing}>
          以古法守护现代健康，以创新激活传统价值。
        </Reveal>
      </div>
    </section>
  )
}
