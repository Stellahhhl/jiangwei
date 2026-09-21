import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import styles from './Problem.module.css'

const CHAIN = ['牙刷', '漱口杯', '水渍', '残留', '微生物']

const PROBLEMS = [
  { title: '积水', desc: '平底结构，残留水无法排出' },
  { title: '残留', desc: '潮湿环境，水垢污渍反复堆积' },
  { title: '细菌·霉菌滋生', desc: '风险不可见，清洁却要反复' },
  { title: '清洁负担', desc: '杯刷分离，台面占用交叉污染' },
]

const STATS = [
  { num: '83.7%', label: '受访者曾发现杯底水垢' },
  { num: '61.2%', label: '每周需专门清洁杯底' },
  { num: '12.5%', label: '每周一次以上消毒' },
]

export default function Problem() {
  return (
    <section className={styles.section} id="problem">
      <div className="container">
        <SectionHead
          kicker="The Problem"
          title="刷牙之后，你真的结束了吗？"
          sub="我们每天清洁口腔，却很少关注与口腔朝夕相伴的漱口杯。"
        />

        {/* 认知冲击：牙刷 → 微生物 */}
        <div className={styles.chain}>
          {CHAIN.map((item, i) => (
            <Reveal key={item} delay={i * 0.08} className={styles.chainItem}>
              <span className={styles.chainText}>{item}</span>
              {i < CHAIN.length - 1 && <span className={styles.chainArrow}>→</span>}
            </Reveal>
          ))}
        </div>

        {/* 传统漱口杯的问题 */}
        <Reveal className={styles.problemGrid}>
          {PROBLEMS.map((p) => (
            <div key={p.title} className={styles.problemCard}>
              <h3 className={styles.problemTitle}>{p.title}</h3>
              <p className={styles.problemDesc}>{p.desc}</p>
            </div>
          ))}
        </Reveal>

        {/* 关键文案 */}
        <Reveal className={styles.punchline}>
          传统漱口杯解决的是<span className={styles.em}>「装水」</span>，匠卫开始解决
          <span className={styles.em}>「卫生」</span>。
        </Reveal>

        {/* 数据佐证 */}
        <div className="stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="stat">
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
