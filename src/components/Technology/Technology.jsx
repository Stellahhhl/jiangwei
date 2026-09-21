import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import ImageSlot from '../ImageSlot/ImageSlot.jsx'
import { IMAGES } from '../../data/images.js'
import styles from './Technology.module.css'

const MODULES = [
  {
    no: '01',
    en: 'Arc-Dome Structure',
    title: '弧形穹底结构',
    desc: '内凸弧面导流，残留水趋近于零，从物理层切断积污条件。',
  },
  {
    no: '02',
    en: 'Sealed UVC Chamber',
    title: '密闭式 UV 消杀空间',
    desc: '杯体倒扣形成半密闭腔体，照射剂量更集中，灭菌率 ≥99.9%。',
  },
  {
    no: '03',
    en: 'Integrated Storage',
    title: '一体化牙刷收纳',
    desc: '中空把手，杯刷一体，让收纳、消杀、归位成为一个动作。',
  },
]

const EXPLODE = ['牙刷', '收纳结构', '杯体', '弧形穹底', '密闭UV空间', '底座']

export default function Technology() {
  return (
    <section className={styles.section} id="technology">
      <div className="container">
        <SectionHead
          dark
          kicker="Technology"
          title="科技不必喧哗"
          sub="Technology, quietly working. 它只需要在你看不见的时候，守护你。"
        />

        <div className={styles.modules}>
          {MODULES.map((m, i) => (
            <Reveal key={m.no} delay={i * 0.1} className={styles.module}>
              <span className={styles.no}>{m.no}</span>
              <p className={styles.en}>{m.en}</p>
              <h3 className={styles.title}>{m.title}</h3>
              <p className={styles.desc}>{m.desc}</p>
            </Reveal>
          ))}
        </div>

        {/* 爆炸图 */}
        <Reveal className={styles.explodeWrap}>
          <div className={styles.explodeChain}>
            {EXPLODE.map((e, i) => (
              <span key={e} className={styles.explodeItem}>
                {e}
                {i < EXPLODE.length - 1 && <i className={styles.arrow}>↓</i>}
              </span>
            ))}
          </div>
          <ImageSlot
            src={IMAGES.exploded}
            label="产品爆炸图（牙刷 / 收纳 / 杯体 / 弧形穹底 / 密闭UV腔 / 底座分层拆解）"
            className={styles.slot}
          />
        </Reveal>

        <Reveal className={styles.closing}>让复杂的科技，变成简单的日常。</Reveal>
      </div>
    </section>
  )
}
