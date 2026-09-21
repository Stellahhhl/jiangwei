import { ImageIcon } from 'lucide-react'

// 图片插槽：传了 src 就渲染真实图片；没传 src 就渲染一个标注「需要放什么图」的占位框。
export default function ImageSlot({ src, alt = '', label = '图片', dark = false, className = '' }) {
  if (src) {
    return <img src={src} alt={alt || label} className={className} />
  }
  return (
    <div className={`image-slot${dark ? ' dark' : ''} ${className}`}>
      <ImageIcon size={26} strokeWidth={1.5} />
      <span>此处放置 · {label}</span>
    </div>
  )
}
