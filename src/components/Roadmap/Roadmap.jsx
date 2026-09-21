import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import styles from './Roadmap.module.css'

const PHASES = [
  {
    period: '短期 · 1 年内',
    title: '产品定型，完成验证',
    items: ['产品定型与第三方认证', '提交 4 项专利', '50 套试用投放', '试销 300 套'],
  },
  {
    period: '中期 · 1–3 年',
    title: '渠道铺开，商业落地',
    items: ['线上旗舰店', '10–20 位 KOL 合作', '3–5 家 B 端客户', 'Pro 版与公司注册'],
  },
  {
    period: '长期 · 3–5 年',
    title: '矩阵拓展，走向海外',
    items: ['智能消毒产品矩阵', '跨境电商（日本 / 东南亚）', '团体标准制定', '乡村小学公益计划'],
  },
]

export default function Roadmap() {
  return (
    <section className={styles.section} id="roadmap">
      <div className="container">
        <SectionHead
          kicker="Roadmap"
          title="未来三年"
          sub="从一只漱口杯，到一个健康器具品牌。"
        />

        <div className={styles.phases}>
          {PHASES.map((p, i) => (
            <Reveal key={p.period} delay={i * 0.1} className={styles.phase}>
              <span className={styles.period}>{p.period}</span>
              <h3 className={styles.title}>{p.title}</h3>
              <ul className={styles.items}>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="stats">
          <Reveal className="stat">
            <div className="stat-num">1.2 万套</div>
            <div className="stat-label">三年累计销售目标</div>
          </Reveal>
          <Reveal className="stat" delay={0.1}>
            <div className="stat-num">30%</div>
            <div className="stat-label">第三年 B 端收入占比</div>
          </Reveal>
          <Reveal className="stat" delay={0.2}>
            <div className="stat-num">25 万</div>
            <div className="stat-label">三年覆盖家庭成员</div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
