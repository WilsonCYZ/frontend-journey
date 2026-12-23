# todo-app
## 函数式更新 prev => ...
为什么优先用函数式：React 会合并多次 setState；如果一次事件里连续改两次，前者会丢掉第一次的结果。函数式写法拿到的 prev 永远是当前最新值。这是一种防错习惯，现在先养成。

## 惰性初始化-传函数不传值
useState(() => ...) 这种“惰性初始化”：传函数而不是值，函数只会在首次渲染时执行一次。如果直接写 useState(loadTodos())，每次渲染都会执行一次 loadTodos，这就造成浪费（loadTodos 没必要反复跑）

## useeFFECT
useEffect 做三件事：在组件渲染完成后执行一个副作用；依赖数组 [todos] 决定“什么时候重新执行”，todos 变了就再执行一次。

时刻表：todos 改变 → 组件重新渲染 → 渲染完 → 执行 effect 中的 setItem。

⚠️ 开发模式下 effect 会跑两次（React StrictMode 故意的，帮你发现副作用 bug）。因为 setItem 是幂等的（写同样的值），不会有问题。以后遇到非幂等的副作用时，可能需要清理函数来处理。

## 子组件职责边界
这是 React 数据流的核心：
``` code
App（拥有状态）
 ├─ props 向下传数据、传回调
 └─ 子组件只负责"展示 + 告诉父组件发生了什么"
```

几个要点：

名字不需要一致。TodoFormProps 里叫 onAdd，父组件传的函数叫 addTodo 没问题——onAdd 只是“插槽名”。你也可以写 <TodoForm onAdd={(t) => addTodo(t)} />。

props 是单向的。子组件只能调用父组件的函数，不能反过来改父组件的 state。所以 addTodo 必须留在 App 里（因为它要调用 setTodos）。

回调里带什么参数，子组件就传什么。

```code
子组件调 onAdd("买牛奶")
     ↓
父组件的 addTodo("买牛奶") 被调用
     ↓
setTodos(prev => [...prev, { title: "买牛奶", ... }])
一整套流程下来，数据从父到子，事件从子到父。
```
key 必须写在父组件的 JSX 上（<TodoItem key={todo.id} />），不能写在子组件内部——key 是 React 用来识别列表项的特殊属性，不是 props。



### 三个状态原则
- 唯一数据源：todos；派生状态（visible / remaining）现场算，不存 useState
- 状态就近：text 搬进 TodoForm，App 不需要知道
- props 只读：子组件通过回调 onToggle/onDelete 通知父组件改状态

### useEffect
- 初始化读：useState(() => loadTodos()) 惰性初始化
- 变化写：useEffect(() => { localStorage.setItem(...) }, [todos])
- 开发模式 StrictMode 下 effect 跑两次（幂等就没事）

### 组件拆分
- types.ts 放共享类型
- App 拥有状态 → 传 props 给 TodoForm / TodoList / FilterBar
- key 写在父组件的 <TodoItem key={...} /> 上

### 踩坑
- 文件命名和内容不一致（TodoForm 里是 TodoItem）
- FilterBar 用了 string 太宽，导致 setFilter 类型不兼容（逆变）
- 列表遍历了 todos 而不是 visible