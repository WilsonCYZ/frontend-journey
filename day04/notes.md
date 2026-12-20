# 模块1（异步任务队列）
```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
```

## 同步代码
立刻执行
```js
console.log('1');
```

## 宏任务队列(MacroTask Queue)
```js
setTimeout(() => console.log('2'), 0)
```
setTimeout 是宿主环境提供的异步 API。调用它时：
1. 把回调函数交给浏览器的计时器模块，等 0ms；
2. 计时器到点后，回调被放入宏任务队列（MacroTask Queue）, setTimeout(fn, 0) = 推迟到当前任务结束后的下一轮宏任务，时间不确定，但一定晚于所有微任务；
3. 当前同步代码继续往下走，不会等待。
```text
宏任务队列：[ () => console.log('2') ]
```

## 微任务（MicroTask Queue）
```js
Promise.resolve().then(() => console.log('3'))
```
Promise.then 是微任务（MicroTask）。Promise.resolve() 立即 fulfilled，所以 .then 的回调马上被放入微任务队列（MicroTask Queue）。
同样不阻塞，继续往下走。
```text
微任务队列：[ () => console.log('3') ]
```

## 执行顺序
```text
时间轴 ──────────────────────────────────────────────────────▶

同步阶段：
  console.log('1')              → 输出 1
  setTimeout(...)               → 注册宏任务，回调进宏任务队列
  Promise.then(...)             → 注册微任务，回调进微任务队列
  console.log('4')              → 输出 4

同步代码结束
        │
        ▼
清空微任务队列：
  then 回调                      → 输出 3

        │
        ▼
事件循环取宏任务：
  setTimeout 回调                → 输出 2
```

| 任务类型 | 例子 | 何时执行 |
|---|---|---|
| 同步任务 | console.log、赋值、函数调用 | 调用栈中立即执行 |
| 微任务（Microtask） | Promise.then、queueMicrotask、MutationObserver | 每一个宏任务执行完毕后，都会把微任务队列清空，然后才取下一个宏任务。 |
| 宏任务（Macrotask） | setTimeout、setInterval、MessageChannel | 每轮事件循环取一个执行 |




# 模块2 
## 2.1 Promise语法说明:
### 2.1.1 Promise的resolve, reject说明
 new Promise((resolve, reject) => {
    resolve 和 reject 是引擎传给 executor 的两个函数
 });
 resolve：把 Promise 变成 fulfilled 的函数；
 reject：把 Promise 变成 rejected 的函数。

 resolve 不是「返回值」，是「通知 Promise 完成」
 resolve 调用后，executor 里后面的代码继续执行，但 Promise 状态只认第一次。
 ```js
new Promise((resolve) => {
  resolve(1);
  console.log('这行还会执行');   // 会执行，resolve 不中断函数
  resolve(2);                    // 无效，只有第一次 resolve 生效
});
 ```
### 2.1.2 resolve 和 return 不一样
executor 的返回值被忽略，必须显式调 resolve。
 ```js
new Promise((resolve) => {
  return 42;      // ❌ 没用，Promise 不会因此变成 42
});
 ```

### 2.1.3 不调用 resolve 会一直 pending
```js
new Promise((resolve) => {
// 什么都不做
});
// 永远 pending，await 会一直等
```

### 2.1.4 .then() 的完整签名
```js
// 第一个是成功回调 onFulfilled，第二个是失败回调 onRejected。两个都可选。传非函数会被忽略（透传）。
promise.then(onFulfilled, onRejected);
```

### 2.1.5 Promise.all 返回值说明
results 是 Promise.all 返回的 Promise resolve 的值，它是一个数组，按传入 Promise 的顺序，收集每个 Promise 各自 resolve 的结果。 

### 2.1.6 await函数
await 用来「等待」一个 Promise 完成，并拿到它的结果。它只能在 async 函数内（或 ES Module 顶层）使用。它会暂停当前 async 函数的执行，但不阻塞主线程/事件循环。

本质：await 是 .then 的语法糖，让异步代码看起来像同步代码。
```js
async function f() {
  const v = await delay(1000);   // 等 1 秒，拿到 resolve 的值
  console.log(v);                // undefined（delay 没传值）
}
```

## 模块3 ： async/await + fetch
### 3.1 要点：
- async 函数总是返回 Promise；
- 函数正常执行完 → 返回的 Promise fulfilled，值为 undefined（如果函数没有 return 值）；
- 函数内部抛错但被 catch 接住 → Promise 仍 fulfilled，值为 undefined（如果错误在函数内消化了）；
- 如果 catch 里再 throw，或 catch 外抛错 → Promise rejected。
- fetch 只有在请求失败时才 reject，收到 404/500 时不会 reject！
  404 会进入 then，不会进入 catch。必须自己检查 res.ok。
- .json() 也是异步的，要 await；它返回的是一个 Promise，不能直接当对象使用。 

## 模块4：DOM 基础
浏览器把 HTML 字符串解析成一棵对象树，这棵树就叫 DOM。document 是这棵树的根，也是 JS 操作它时的入口。
在 Java 里类比：DOM 就是内存里的对象模型，document 类似一个全局的 Repository，你可以查、增、删、改。
