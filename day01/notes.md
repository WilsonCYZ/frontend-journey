# 问题清单：
## radio 的 id 与 name 分工（这是两件不同的事）
- `id`：**全文档唯一**，作用是给 `<label for="...">` 关联，给 JS 取值
- `name`：**同组必须相同**，作用是把多个 radio 归为一组，实现"只能选一个"

我之前把两个 radio 都写成 id="gender"，导致：
1. HTML 不合法（id 重复）
2. 三个 label 的 for 全都指向第一个 radio，点"女"也会选中"男"

## fieldSet的默认样式大概如此:
/* 浏览器 UA 样式表里大概长这样 */
```css
fieldset {
  border: 2px groove;
  padding: 0.35em 0.75em;
  min-width: min-content;
}
```

## flex gap 不穿透  
flex 的 gap 只作用于"直接子元素"
form (flex)
├── fieldset          ← form 的直接子元素，能吃到 gap
│   ├── .field        ← fieldset 的子元素，吃不到 form 的 gap
│   ├── .field
│   └── .field
└── .actions

**解法**：让 fieldset 自己也变成 flex 容器
fieldset { display: flex; flex-direction: column; gap: 16px; }

## 表单控件不继承字体
表单控件（button / input / select / textarea）默认不继承 font-family——它们用系统默认字体
例如：
button,
input {
  font-family: inherit;   /* 补上这一行 */
}

渲染流程：HTML→DOM、CSS→CSSOM、合并成 Render Tree、Layout（算位置）、Paint（填像素）、Composite（合成）
强缓存 vs 协商缓存：max-age 命中 → 不发请求（disk cache）；ETag 命中 → 发请求回 304（省流量不省请求）
盒模型：content / padding / border / margin 四层；box-sizing: border-box 让 width 变成"最终宽度"



## CSS 是逐属性合并，不是整块覆盖
- 浏览器为每个元素的**每个属性**最终只算出一个值
- 只有**同一个属性**被多条规则设置时，才需要判断谁赢
- 判断顺序：
  1. `!important` 最高（少用）
  2. 优先级：行内(1000) > id(100) > 类/属性/伪类(10) > 元素(1) > *(0)
  3. 全部相同时，**后写的赢**
- 我的代码里的实例：
  - `button[type="reset"]`（权重 11）赢过 `button`（权重 1）→ 重置按钮是白底
  - `button[type="reset"]:hover`（21）赢过 `button:hover`（11）→ 悬停是浅灰不是深蓝

# 验收题
## 1.从输入 URL 到页面显示，依次发生了什么？DOM 和 CSSOM 分别从哪来？
  输入 URL → DNS 解析 → 建立连接（TCP/TLS）→ HTTP 请求 & 响应 → 拿到 HTML → 解析构建 DOM、遇到 CSS 构建 CSSOM → 生成渲染树 → 布局 → 绘制 → 合成，页面出现在屏幕上。

### 完整分步

1. **URL 解析**
浏览器判断协议、域名、路径、参数；如果是 `http/https` 才走网络，也可能是本地缓存、`data:`、`file:` 等。
2. **DNS 解析**
把域名转为 IP：先查浏览器缓存 → 系统缓存 → 本地 hosts → 递归 DNS 服务器。
3. **建立传输连接**
   - HTTP/1.1：TCP 三次握手；HTTPS 还要 TLS 握手加密。
   - HTTP/2 / HTTP/3（QUIC）走对应的连接流程。
4. **发送 HTTP 请求**
浏览器组装请求行、请求头、请求体，发给服务器。
5. **服务器处理，返回 HTTP 响应**
服务器处理后返回状态码、响应头、响应体（通常是 HTML）；可能带缓存控制、编码、安全头。
6. **接收资源，进入解析阶段**
浏览器一边流式接收 HTML，一边逐步解析，不需要等全部下载完。
   - 解析 HTML，生成 **DOM（文档对象模型）**。
   - 解析过程遇到 `<link rel="stylesheet">`、`<style>`，下载并解析 CSS，生成 **CSSOM（CSS 对象模型）**。
   - 如果遇到 JS，JS 会阻塞 HTML 和 CSS 解析（除非加 `defer` / `async`），因为 JS 可以修改 DOM、CSSOM。
7. **构建渲染树（Render Tree）**
把 DOM + CSSOM 合并：只包含可见元素和对应的样式，`display: none` 的节点不会进渲染树。
8. **布局（Layout / Reflow）**
计算渲染树里每个元素在视口中的位置、大小。
9. **绘制（Paint）**
按计算好的样式填充颜色、图片、阴影、边框等，生成图层像素信息。
10. **合成（Composite）**
把多个图层交给 GPU 合成，最终输出到显示器。

### DOM 从哪来

来自 **HTML 解析结果**：
浏览器解析 HTML 标记，把标签、文本、注释组织成树状对象，就是 DOM。JS 也可以动态增删改 DOM。

### CSSOM 从哪来

来自 **CSS 样式解析结果**，来源包括：

- 内联 `<style>`
- 外部样式表 `<link>` 下载的 CSS
- 元素 `style` 内联样式
- 浏览器默认样式（user agent stylesheet）

浏览器把这些样式合并、计算优先级、继承，形成 CSSOM，它包含每个选择器对应的样式规则、计算样式。


## 2. `box-sizing: border-box` 改变了什么？为什么几乎所有项目都先设它？
### 1. 它改变了什么

`box-sizing` 控制**宽高计算的基准**：

- 默认值：`content-box`
`width / height` 只代表**内容区（content）** 的大小。
元素总宽度 = width + 左右 padding + 左右 border。padding、border 会把盒子撑大。
- `border-box`
`width / height` 是**整个盒子（content + padding + border）** 的总尺寸。
内容区会自动收缩，来让出 padding 和 border；加内边距、边框不会撑大设定好的宽高。

> 
> 注意：`margin` 始终不算在这个盒子尺寸里，两种模式都不受它影响。

### 2. 为什么项目普遍全局设置
`border-box` 让 width/height 包含 border 和 padding，内容自动收缩；全局设置是为了布局可控、不用手动计算盒子增量，减少布局错乱。


## 3. `<label for="x">` 的 `for` 指向什么？它带来什么实际好处？
- `for` 的值，指向**表单控件的 `id`**（不是 `name`）。

- 好处：
1. **点击区域变大**：不只是小复选框 / 单选框，点旁边文字也能选中，体验更好。
2. **无障碍（a11y）**：屏幕阅读器会把 label 和输入框关联起来，朗读标签文本，方便视障用户。
3. **语义关联**：明确说明这个标签是属于哪个表单控件，利于浏览器、辅助设备识别。
4. **移动端触摸目标变大** 单选框、复选框本身只有 13×13 左右，手指根本点不准。label 关联后，整个文字区域都可点，实际触摸区域能到 100×40 以上——这是移动端可用性的硬指标（业界建议最小 44×44）。