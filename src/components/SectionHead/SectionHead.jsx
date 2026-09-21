import Reveal from '../Reveal/Reveal.jsx'

// 章节通用标题区（Apple 式：英文小标签 + 中文大字 + 一句副标）
export default function SectionHead({ kicker, title, sub, dark = false }) {
  return (
    <Reveal className={`section-head${dark ? ' dark' : ''}`}>
      {kicker && <p className="section-kicker">{kicker}</p>}
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </Reveal>
  )
}
