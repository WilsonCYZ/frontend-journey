# day09
## useEffect 的三种依赖写法
``` tsx
// ① 不写依赖数组：每次渲染后都执行（几乎不用）
useEffect(() => { ... });

// ② 空数组：只在"挂载后"执行一次（初始化）
useEffect(() => { ... }, []);

// ③ 写依赖：依赖项变了才执行
useEffect(() => { ... }, [keyword]);
```

## AbortController + StrictMode 双执行 → 你会看到 canceled 请求

## 联合类型三态 
status: 'loading' | 'success' | 'error'

## useDebounce 的原理
（clearTimeout 再 setTimeout）

## err 
err是 unknown，要 instanceof Error 收窄

# hooks的规则
Hook 名必须以 use 开头 —— 这不是命名风格，是 React 的硬性规则。React 和 lint 靠前缀判断“这里面是不是有 Hook”，叫 fetchPosts 会被当成普通函数，相关规则不会生效。
[limit] 进了依赖数组 —— 这样给 usePosts(50) 传不同值时类型和逻辑都自然支持。顺便让你再观察一次依赖数组的作用。
改完 tsc 应该依然 0 报错。抽完这一层，你的目录就完全符合
“数据层（hooks） + 展示层（components） + 类型（types）”的结构了