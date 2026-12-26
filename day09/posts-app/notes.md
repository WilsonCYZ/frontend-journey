# day09

## 模块 A｜路由基础
路由库做三件事：

- 解析 URL → 决定渲染哪个组件
- 拦截 <Link> 的点击 → 改 URL 但不刷新页面（对比普通 <a>：会整页重载）
- 提供导航与参数 API（useParams、useNavigate、useSearchParams）


``` tsx
import { useParams } from 'react-router-dom';
```
从 react-router-dom 命名导入 useParams Hook，用来读取当前路由的动态参数。

``` tsx
const { id } = useParams<{ id: string }>();
```
- 调用 useParams() 获取 URL 参数对象；
- <{ id: string }> 是 TS 泛型，告诉 TS「这个参数对象里有 id，类型是 string」；
- useParams() 返回的是「对象」, const { id } = ... 是对象解构，把对象里的 id 属性取出来赋值给变量 id。
  {} 是按「属性名」解构，不是按位置 


### hooks的规则
Hook 只能出现在两种地方的顶层：

React 组件函数的函数体内（不是里面再套 if/for/函数）
自定义 Hook 的函数体内
不能在：模块顶层、条件分支里、循环里、嵌套函数里。


### 路由组件
``` text
App
├── <nav>  导航栏
│   ├── NavLink to="/"       → 文章
│   └── NavLink to="/about"  → 关于
└── <Outlet />  ← 子页面渲染位置（文章列表 / 关于页 / 详情页）
```
NavLink：特殊版 <Link>，知道当前路由是否匹配自己，可以自动/手动加激活样式；
Outlet：子路由出口，父路由组件里留个位置，子路由组件会渲染到这里。

``` tsx
<Outlet />
```
App 作为父级布局，自己不放具体页面内容；
具体页面由路由配置里的子路由决定；
当前 URL 匹配哪个子路由，那个子路由组件就渲染到 <Outlet /> 的位置。


如果不用 createBrowserRouter，传统 JSX 写法：
``` tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<PostListPage />} />
          <Route path="posts/:id" element={<PostDetailPage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```


### 解构
``` ts
function getClass({ isActive }: { isActive: boolean }) {
  return isActive ? 'active' : '';
}
```
|部分	|写法	|作用|
|---|---|---|
|冒号左边	|{ isActive }|	解构：从传入的对象里把 isActive 属性取出来|
|冒号右边|	{ isActive: boolean }|s	类型注解：说明这个参数对象的形状|

左边是 JS 的解构语法（运行时取值）；
右边是 TS 的类型语法（编译期检查）。

调用
``` ts
getClass({ isActive: true });
```
==>
1. 传入一个对象 { isActive: true }；
2. TS 检查它是否符合类型 { isActive: boolean }：true 是 boolean，✅；
3. 进入函数时，左边 { isActive } 解构，等价于：
``` ts
const isActive = arguments[0].isActive;   // true
```
4. 函数体里直接用 isActive，拿到 true；
5. 返回 'active'。

右边类型也可以抽成 interface / type
内联写 { isActive: boolean } 适合只用一次的情况。如果要复用，可以抽出来：
``` ts
interface ActiveProps {
  isActive: boolean;
}

function getClass({ isActive }: ActiveProps) {
  return isActive ? 'active' : '';
}
```

组件 props 本质也是「对象解构 + 类型注解」，只是参数对象是 React 传进来的 props。

#### 别名解构
``` ts
function getClass({ isActive: active }: { isActive: boolean }) {
  return active ? 'active' : '';
}
```

#### 取多个属性
``` ts
function fn({ a, b }: { a: number; b: string }) {
  console.log(a, b);
}
fn({ a: 1, b: 'x' });
```

#### 嵌套对象解构
``` ts
function fn({ user: { name } }: { user: { name: string } }) {
  console.log(name);
}
fn({ user: { name: '张三' } });
```


## 模块B
### loader
loader 是 React Router 数据路由的核心：在对应路由组件渲染之前执行，用来提前拿数据。
流程:
1. 用户访问 /posts/123；
2. React Router 先调用 loader，传入 { params, request, ... }；
3. loader 返回一个 Promise（fetchPost('123')）；
4. 等 Promise resolve 后，再渲染 PostDetailPage；
5. 组件里用 useLoaderData() 拿 loader 返回的数据。


fetch 的模板字符串、JSX 里 {} 插值）——JS 里 "引号类型"决定字符串行为：

'...' / "..."：纯字面量，${} 不生效
`...`：模板字符串，${} 会求值


#### loader 和 useEffect 的区别：

|  |useEffect + fetch |	loader|
|---|---|---|
时机	|渲染之后开始请求	|渲染之前拿到数据|
三态	|要自己写 loading/error	|路由自动处理：errorElement|
和 URL 的关系|	不相关	|数据 = URL 的函数（/posts/1 → 第 1 篇）|
竞态|	要 AbortController	|路由自己取消过期请求|



### params 的类型是什么
loader 函数收到一个参数对象，React Router 的类型定义大致是：
``` ts
interface LoaderFunctionArgs {
  request: Request;
  params: Params<string>;   // { [key: string]: string | undefined }
  context?: unknown;
}
```

Params<string> 的索引签名是：
``` ts
type Params<Key extends string = string> = {
  readonly [key in Key]: string | undefined;
};
```
TS 不知道「当前这个路由一定匹配了 :id 所以运行时一定有值」，它只知道 params 是个可能缺 key 的字典，所以 params.id 可能是 undefined。

当fetchPost 要求的类型是string,不是 string | undefined。
```ts
fetchPost(params.id);
// ❌ TS 报错：Argument of type 'string | undefined' is not assignable to parameter of type 'string'
```

<b>! 就是非空断言</b>
id! 的意思是：「我向 TS 保证，这里的 id 一定不是 null / undefined，请把它当成 string 处理。」
运行时：! 什么都不做，不会检查，不会转换，只是编译期把类型从 string | undefined 收窄成 string；
如果运行时它真的是 undefined，fetchPost(undefined) 会出错，! 不会救你。

### useSearchParams
SearchBar 调 setSearchParams 改 URL → URL 变了 → PostList 里的 useSearchParams 重新渲染拿到新 q。 不需要父子 props，也不需要全局状态库。

地址栏会变成 /posts?q=react；

刷新页面后 q 还在；

把链接发给别人，对方打开也是同一个搜索词。



## 通用样式设定
给多个区块统一设置 .container { max-width; margin-inline: auto; padding-inline: 16px; }，以后新增区块不会再“跑偏”。