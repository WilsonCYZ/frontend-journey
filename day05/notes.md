# 模块1： 事件委托
委托只绑在父容器上一次，无论子元素怎么变都有效

```text
data- 前缀	HTML 标准规定的命名约定。只要写成 data-xxx，浏览器就会把它收进元素的 dataset 对象

 因为 id 必须全页面唯一，而真实项目里像“删除按钮”这种会重复出现很多个，你不可能每个都设成唯一 id；更重要的是 id 不是数据，data-* 才是。以后 Todo 里你会这么写：
```

```js
todos.forEach(todo => {
  const li = document.createElement('li');
  li.dataset.id = todo.id;         // ← 把数据的 id 挂到 DOM 上
  ...
});
```

# 模块2｜localStorage
localStorage 是浏览器提供的同源持久化存储，数据存在用户本地，关掉浏览器也在。
核心特点：只能存字符串、同源共享、容量约 5MB、同步 API。
```js
// 存储的例子
localStorage.setItem(key, JSON.stringify(data));

// 读取必须步骤
const raw = localStorage.getItem(key);
const data = JSON.parse(raw);
```

```text
凡是涉及 import/export、fetch 或 ES 模块的项目，都不能直接双击 HTML 打开，必须经 HTTP 服务。

cd 到目标目录 ==>
 python -m http.server 8080 ==>
 http://localhost:8080/storage.html
```

## 模块3：todo应用
- todos 数组就是唯一数据源。界面只由它渲染得出，不要反过来从 DOM 读取数据。
- 用 map / filter 生成新数组并重新赋值给 todos，而不是在原数组上修改。
- 函数声明会提升（hoisting），整个函数体在代码执行前就已经存在了。注意变量的加载顺序问题 
- 通过 li.dataset.id 获取 id，注意是字符串，要转成数字
### 事件委托的思路：
<b>把监听统一绑在父容器上，利用事件冒泡让所有子元素的点击都经过父容器，然后在父容器里判断到底点中了哪个元素。</b>
四步：绑定父容器 → 找到元素 → 读取 id → 调用业务函数。

### 核心API
| API | 作用 | 返回 |
| --- | --- | --- |
| `e.target` | 真正被点击的元素（可能是按钮里的 `<span>`） | `Element` |
| `el.closest(selector)` | 从自己开始，沿 DOM 向上找第一个匹配的祖先 | `Element / null` |
| `el.matches(selector)` | 判断这个元素自己是否匹配选择器 | `boolean` |
| `el.dataset.xxx` | 读取 `data-xxx` 属性 | `string` |


