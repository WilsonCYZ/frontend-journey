## Day 02
- position 五值：static / relative（占位，相对自己）/ absolute（脱流，相对最近定位祖先）/ fixed（视口）/ sticky（滚动到阈值后粘住）
- 绝对定位的参照物是"最近的已定位祖先" → 父级要 `position: relative`
- Grid：flex 一维 content-driven，grid 二维 layout-driven
- `repeat(auto-fit, minmax(240px, 1fr))` 一行实现响应式列数；容器属性写在父级
- transition 写常态、hover 只写结果值
- 踩坑：容器属性写错元素（.card vs .grid）；CSS 规则没有对应元素 → 不生效