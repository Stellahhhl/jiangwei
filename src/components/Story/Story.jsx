import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import styles from './Story.module.css'

const BEATS = [
  { no: '01', text: '一个每天都会使用，却很少被认真设计的东西 —— 漱口杯。' },
  { no: '02', text: '我们发现，传统产品解决了「使用」，却没有真正解决「卫生」。' },
  { no: '03', text: '于是，我们重新设计：从结构开始，从材料开始，再让科技进入其中。' },
  { no: '04', text: '匠卫 —— 以古法守护现代健康，以创新激活传统价值。' },
]

export default function Story() {
  return (
    <section className={styles.section} id="story">
      <div className="container">
        <SectionHead kicker="Our Story" title="为什么是匠卫？" />

        <div className={styles.beats}>
          {BEATS.map((b, i) => (
            <Reveal key={b.no} delay={i * 0.1} className={styles.beat}>
              <span className={styles.no}>{b.no}</span>
              <p className={styles.text}>{b.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.team}>
          <p className={styles.teamTitle}>我们的团队</p>
          <p className={styles.teamDesc}>
            一支相信「小器物也可以有大守护」的团队，把专业卫生能力，转化为每个人顺手的日常动作。
          </p>
        </Reveal>
      </div>
    </section>
  )
}
