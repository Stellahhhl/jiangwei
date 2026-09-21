import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import styles from './DayInLife.module.css'

const DAY = [
  { time: '07:00', label: 'Morning', desc: '刷牙。使用匠卫。' },
  { time: '07:01', label: 'Rinse', desc: '放回杯体，自动进入消杀。' },
  { time: '07:15', label: 'Done', desc: '消杀完成，杯体保持收纳状态。' },
  { time: '22:30', label: 'Night', desc: '再次使用，周而复始。' },
]

export default function DayInLife() {
  return (
    <section className={styles.section} id="life">
      <div className="container">
        <SectionHead
          kicker="A Day with Jianwei"
          title="每一天的洗漱，都应该从干净开始"
        />

        <div className={styles.timeline}>
          {DAY.map((d, i) => (
            <Reveal key={d.time} delay={i * 0.1} className={styles.item}>
              <span className={styles.dot} />
              <div className={styles.time}>{d.time}</div>
              <div className={styles.label}>{d.label}</div>
              <p className={styles.desc}>{d.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.closing}>
          使用 → 消杀 → 收纳，一个动作完成一次卫生闭环。
        </Reveal>
      </div>
    </section>
  )
}
