import { Hotel, HeartPulse, Building2, Palmtree } from 'lucide-react'
import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import styles from './Business.module.css'

const SCENES = [
  { icon: Hotel, title: '酒店', desc: '客房洗漱用品，提升卫生品质' },
  { icon: HeartPulse, title: '医疗健康机构', desc: '健康护理场景，高标准卫生要求' },
  { icon: Building2, title: '企业', desc: '商务礼赠 / 定制，传递健康心意' },
  { icon: Palmtree, title: '文旅', desc: '非遗文创 / IP 联名，文化破圈' },
]

const SERVICES = ['B2B 定制', 'IP 联名', '企业礼赠', '文旅合作']

const MODEL = [
  { title: 'To C 零售', desc: '电商 / 线下体验' },
  { title: 'To B 定制', desc: '批量采购 / 品牌定制' },
  { title: '联名授权', desc: 'IP 合作 / 衍生收益' },
]

export default function Business() {
  return (
    <section className={styles.section} id="business">
      <div className="container">
        <SectionHead
          kicker="Business"
          title="为更多场景定制健康体验"
          sub="To C 零售 + To B 定制，让健康价值进入更多场景。"
        />

        {/* B端场景 */}
        <div className={styles.scenes}>
          {SCENES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className={styles.scene}>
              <s.icon size={28} strokeWidth={1.5} className={styles.sceneIcon} />
              <h3 className={styles.sceneTitle}>{s.title}</h3>
              <p className={styles.sceneDesc}>{s.desc}</p>
            </Reveal>
          ))}
        </div>

        {/* 服务形式 */}
        <Reveal className={styles.services}>
          {SERVICES.map((s) => (
            <span key={s} className={styles.serviceTag}>{s}</span>
          ))}
        </Reveal>

        {/* 商业模式 + 定价 */}
        <div className={styles.modelWrap}>
          <div className={styles.model}>
            {MODEL.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08} className={styles.modelItem}>
                <h4 className={styles.modelTitle}>{m.title}</h4>
                <p className={styles.modelDesc}>{m.desc}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className={styles.price}>
            <div className={styles.priceNum}>168 – 368</div>
            <div className={styles.priceUnit}>元 / 套</div>
            <p className={styles.priceNote}>三种非遗材质，同一份健康科技</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
