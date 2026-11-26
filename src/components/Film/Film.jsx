import Reveal from '../Reveal/Reveal.jsx'
import SectionHead from '../SectionHead/SectionHead.jsx'
import styles from './Film.module.css'

export default function Film() {
  return (
    <section className={styles.section} id="film">
      <div className="container">
        <SectionHead
          kicker="Watch the Film"
          title="关于匠卫"
          sub="从一只漱口杯开始，看传统与科技如何守护每一天。"
        />

        <Reveal className={styles.wrap}>
          <div className={styles.videoBox}>
            {/* 使用原生 controls，保证点击播放即带声音；音量/全屏由浏览器原生控件提供 */}
            <video
              className={styles.video}
              poster={import.meta.env.BASE_URL + 'video-poster.jpg'}
              controls
              muted={false}
              preload="metadata"
              playsInline
            >
              <source src={import.meta.env.BASE_URL + 'promo.mp4'} type="video/mp4" />
              您的浏览器不支持视频播放。
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
