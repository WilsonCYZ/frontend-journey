# 模块 A｜useQuery
## 三个必读概念：

|字段|	是什么|	什么时候用|
|---|---|---|
|queryKey	|缓存键，数组	|['posts']、['post', id] 分开存|
|queryFn |	取数函数，返回 Promise |	就是把 fetchPosts 传进去|
|isPending	|还没有任何数据（首次加载）|	显示“加载中…”|


|能力	|说明|
|---|---|
|缓存|	访问过 /posts/1 再回来，不重新加载|
|去重|	两个组件同时请求同一 key，只发一个请求|
|重试	|失败自动重试（配了 retry: 1）|
|窗口聚焦刷新	|切回标签页时自动 refetch（默认行为）|
|后台刷新|	有旧数据时先显示旧的，再后台更新|


### queryKey 是 TanStack Query 缓存数据的「唯一地址 / 身份证」。['post', id] 表示「这篇文章（post）的详情数据，由具体的 id 区分」；缓存查找、命中、更新、失效，全靠它。

### useQuery 的工作流程：
1. 先拿 queryKey 去缓存里查：有没有 ['post', '1'] 这份数据？
2. 有且未过期 → 直接返回缓存，不调 queryFn，不发请求；
3. 没有 / 过期 → 调 queryFn 请求数据，成功后按 queryKey 存进缓存；
4. 之后 id 变了（比如从 /posts/1 跳到 /posts/2），queryKey 变成 ['post', '2'] → 查不到 → 重新请求 fetchPost('2')。

####  分层结构：资源类型 + 参数
``` ts
['post', id]        // 文章详情，按 id 区分
['posts']           // 文章列表
['posts', { page: 1, q: 'react' }]   // 带筛选条件的列表
['user', userId, 'profile']          // 嵌套资源  
```
数组第一个元素通常是资源名/命名空间，后面是区分不同请求的参数。

#### 数组可以做「前缀匹配」
``` ts
// 只失效这一篇文章的缓存
queryClient.invalidateQueries({ queryKey: ['post', '1'] });

// 失效所有以 'post' 开头的缓存（文章1、文章2...全失效）
queryClient.invalidateQueries({ queryKey: ['post'] });

// 失效所有缓存
queryClient.invalidateQueries();
```

#### 自动序列化与顺序无关
会被当成同一个 key（对象属性顺序不影响哈希）。所以数组 + 普通对象是推荐写法

### queryFn
规则：queryFn 用了什么变量，queryKey 就要包含什么


# 模块 B｜useMutation + 缓存更新
useQuery 管“读”，useMutation 管“写”（POST/PUT/DELETE）。

## 两种更新缓存的方式
### 方式一：invalidateQueries —— 把缓存标记为“脏”，自动重新请求
``` tsx
onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
```
queryKey: ['posts'] 是前缀匹配，会失效所有以 'posts' 开头的 query。适合“服务端才是权威数据源”的场景。

缓存里的每条数据都必须有唯一的 id，因为 React 的 key 要使用它。

### setQueryData —— 直接改缓存，立即响应，不发网络请求
``` tsx
onSuccess: (newPost) => {
  queryClient.setQueryData<Post[]>(['posts'], (old = []) => [newPost, ...old]);
},
```
真实项目两者常结合：onMutate 先 setQueryData 做乐观更新（不等服务器先让界面变化），onError 回滚，onSettled 再 invalidateQueries 重新核对。