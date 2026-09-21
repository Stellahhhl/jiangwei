import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import ImageSlot from '../ImageSlot/ImageSlot.jsx'
import { IMAGES } from '../../data/images.js'
import styles from './TripleDefense.module.css'

const LAYERS = [
  {
    no: '01',
    en: 'Arc-Dome Structure',
    title: '结构防护',
    desc: '弧形穹底，自动排水。内凸弧面让残留水趋近于零，从物理层面切断水垢与细菌的滞留条件。',
    tags: ['内凸弧面', '排水效率 +85%', '无清洁死角'],
    visual: 'slot',
    slotLabel: '弧形穹底排水结构示意图',
    img: IMAGES.arcDome,
  },
  {
    no: '02',
    en: 'Natural Material',
    title: '材质防护',
    desc: '非遗天然材质，长效抑菌。不依赖化学涂层，不随使用衰减，全使用周期稳定安全。',
    tags: ['无化学涂层', '天然抑菌', '长效不衰减'],
    visual: 'cups',
  },
  {
    no: '03',
    en: 'Sealed UVC',
    title: '科技防护',
    desc: '密封腔体 UV 消杀，收纳即消杀。杯体倒扣形成半密闭腔，照射剂量更集中、更高效。',
    tags: ['254nm UVC', '10–15 分钟', '灭菌率 ≥99.9%'],
    visual: 'slot',
    slotLabel: 'UV 消杀底座特写（蓝色灯带亮起）',
    img: IMAGES.uvBase,
  },
]

export default function TripleDefense() {
  return (
    <section className={styles.section} id="defense">
      <div className="container">
        <SectionHead
          kicker="Triple Defense"
          title="三重防护"
          sub="结构 × 材质 × 科技，把「记得清洁」变成「收纳即完成」。"
        />

        <div className={styles.layers}>
          {LAYERS.map((layer, i) => {
            const reverse = i % 2 === 1
            return (
              <Reveal key={layer.no} className={`${styles.layer} ${reverse ? styles.reverse : ''}`}>
                <div className={styles.text}>
                  <span className={styles.no}>{layer.no}</span>
                  <p className={styles.en}>{layer.en}</p>
                  <h3 className={styles.title}>{layer.title}</h3>
                  <p className={styles.desc}>{layer.desc}</p>
                  <ul className={styles.tags}>
                    {layer.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.visual}>
                  {layer.visual === 'slot' ? (
                    <ImageSlot src={layer.img} label={layer.slotLabel} className={styles.slot} />
                  ) : (
                    <div className={styles.cups}>
                      {[
                        { src: IMAGES.bamboo, name: '碳化竹' },
                        { src: IMAGES.porcelain, name: '德化白瓷' },
                        { src: IMAGES.tin, name: '传统锻锡' },
                      ].map((c) => (
                        <figure key={c.name} className={styles.cupFigure}>
                          <img src={c.src} alt={c.name} className={styles.cupImg} />
                          <figcaption>{c.name}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* 三层重组 */}
        <Reveal className={styles.combine}>
          <span>结构</span>
          <b>×</b>
          <span>材质</span>
          <b>×</b>
          <span>科技</span>
          <i>→</i>
          <span className={styles.combineResult}>三重防护</span>
        </Reveal>
        <Reveal className={styles.combineSub}>使用 → 消杀 → 收纳，一次顺手完成</Reveal>
      </div>
    </section>
  )
}
