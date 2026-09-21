import Reveal from '../Reveal/Reveal.jsx'
import styles from './CTA.module.css'

export default function CTA() {
  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <Reveal className={styles.inner}>
          <p className={styles.kicker}>Meet Jianwei</p>
          <h2 className={styles.title}>从一只漱口杯开始</h2>
          <p className={styles.sub}>重新定义口腔卫生的最后一厘米。</p>
          <div className={styles.buttons}>
            <a href="#top" className={styles.primary}>立即体验</a>
            <a href="#business" className={styles.ghost}>产品咨询</a>
            <a href="#business" className={styles.ghost}>商务合作</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
