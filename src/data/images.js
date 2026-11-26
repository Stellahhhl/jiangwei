// ============================================================
// 图片清单 —— 全站所有图片集中在这里管理。
// 使用 import.meta.env.BASE_URL 生成相对路径，保证部署到
// GitHub Pages 等子路径时图片仍能正确加载。
// 全站图片共 10 张，已全部就绪。
// ============================================================
const base = import.meta.env.BASE_URL

export const IMAGES = {
  logo: `${base}logo.png`,

  // 三款材质抠图
  porcelain: `${base}porcelain.png`, // 德化白瓷 · 主力款（Hero 主图 + 材质卡）
  bamboo: `${base}bamboo.png`,       // 碳化竹 · 首推款
  tin: `${base}tin.png`,             // 传统锻锡 · 高端款

  // 结构与科技
  arcDome: `${base}arc-dome.png`,          // 弧形穹底排水结构示意图（三重防护·结构防护）
  uvBase: `${base}uv-base.png`,            // UV 消杀底座特写（三重防护·科技防护）
  exploded: `${base}exploded.png`,         // 产品爆炸图（核心科技）

  // 非遗工艺
  craftBamboo: `${base}craft-bamboo.png`,        // 非遗工艺 · 碳化竹
  craftPorcelain: `${base}craft-porcelain.jpg`,  // 非遗工艺 · 德化白瓷
  craftTin: `${base}craft-tin.jpg`,              // 非遗工艺 · 传统锻锡
}
