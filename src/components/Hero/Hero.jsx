import { motion } from 'framer-motion'
import { IMAGES } from '../../data/images.js'
import styles from './Hero.module.css'

const ease = [0.22, 1, 0.36, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.12 * i, ease },
  }),
}

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.inner}>
        {/* 产品图 + 光晕 */}
        <motion.div
          className={styles.stage}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
        >
          <div className={styles.halo} aria-hidden />
          <img src={IMAGES.porcelain} alt="匠卫 · 德化白瓷漱口杯" className={styles.cup} />
          <div className={styles.uvGlow} aria-hidden />
        </motion.div>

        <motion.h1 className={styles.title} variants={fadeUp} initial="hidden" animate="show" custom={1}>
          匠卫
        </motion.h1>

        <motion.p className={styles.subtitle} variants={fadeUp} initial="hidden" animate="show" custom={2}>
          重新定义口腔卫生的最后一厘米。
        </motion.p>

        <motion.ul className={styles.tags} variants={fadeUp} initial="hidden" animate="show" custom={3}>
          <li>三重防护</li>
          <li>智能消杀</li>
          <li>非遗材质</li>
        </motion.ul>

        <motion.div className={styles.cta} variants={fadeUp} initial="hidden" animate="show" custom={4}>
          <a href="#materials" className={styles.btnPrimary}>了解匠卫</a>
          <a href="#technology" className={styles.btnGhost}>探索科技</a>
        </motion.div>
      </div>
    </section>
  )
}
