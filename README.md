# joye-g5s1

《佳宜时光》五年级上学期（G5-S1），35 篇原创儿童校园成长故事。骨架来自 joye-g4s2。

## 这一册讲什么

- 九月二日开学，佳宜升上五年级：教室搬到北楼四层，窗外的大樟树第一次整个落在眼里，从树梢到树根，一层一层。
- 开学第一天，黑板正中写着两个字：问题。一学期下来，每个人攒了一整本问题，最后订成一册《问题》：依菡画封面，清和题字，弟弟还按了一个手印。
- 家里的弟弟于清华从一岁三个月长到一岁七个半月：九月刚会跑，十二月十二日清清楚楚叫了一声“姐姐”，一月指着天上的东西问“那，是什么？”。
- 小队去看海、挨了一场桂花雨、在选举里差了七票、追了七颗流星；立冬喝羊肉汤，弟弟半夜烧到三十九度二，冬至包汤圆，元旦爬城隍山。
- 结业那天，《问题》订成册，题记是“问题不会结束，它会长大”；樟树下埋下一只玻璃瓶，约好 2031 年 6 月 24 日再挖出来。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5180
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4180
```
