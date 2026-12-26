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