import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import styles from './Compare.module.css'

const COLS = ['普通漱口杯', '涂层型产品', '开放式UV', '匠卫']

const ROWS = [
  { label: '减少积水', values: ['△', '△', '—', '✓'] },
  { label: '材质防护', values: ['—', '✓', '—', '✓'] },
  { label: '杯体消杀', values: ['—', '—', '△', '✓'] },
  { label: '牙刷收纳', values: ['△', '△', '✓', '✓'] },
  { label: '使用—消杀—收纳', values: ['—', '—', '—', '✓'] },
]

function Mark({ v }) {
  const cls = v === '✓' ? 'yes' : v === '△' ? 'partial' : 'no'
  return <span className={`${styles.mark} ${styles[cls]}`}>{v}</span>
}

export default function Compare() {
  return (
    <section className={styles.section} id="compare">
      <div className="container">
        <SectionHead
          kicker="Why Different"
          title="我们究竟改变了什么？"
          sub="不是某一个功能更强，而是把原本分散的问题，整合成一个完整的卫生闭环。"
        />

        <Reveal className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.labelCol}></th>
                {COLS.map((c) => (
                  <th key={c} className={c === '匠卫' ? styles.highlightHead : ''}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label}>
                  <td className={styles.labelCol}>{r.label}</td>
                  {r.values.map((v, i) => (
                    <td key={i} className={i === COLS.length - 1 ? styles.highlightCell : ''}>
                      <Mark v={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}
