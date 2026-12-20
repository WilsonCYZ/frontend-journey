//1. 写一个 delay(ms) 函数，返回在 ms 毫秒后 resolve 的 Promise
const delay = (ms) => {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
};

// 传值延迟
// const delay = (ms, value) => new Promise((resolve) => {
//   setTimeout(() => resolve(value), ms);
// });

//2. 用 Promise.all 同时模拟两个 1 秒的“请求”，验证总耗时约 1 秒而不是 2 秒（用 console.time 测）
const request1 = () => delay(1000).then(() => 'Request 1 completed');
const request2 = () => delay(1000).then(() => 'Request 2 completed');

console.time('Total time');
// 两个函数同时执行
Promise.all([request1(), request2()])
    .then((results) => {
        console.log(results);
        console.timeEnd('Total time');
    });


// 3. 故意让其中一个 reject，看 all 和 allSettled 的区别 
const request3 = () => delay(1000).then(() => 'Request 3 completed');
const request4 = () => delay(1000).then(() => { throw new Error('Request 4 failed'); });

const p3 = request3();
const p4 = request4();

/* 错误测试：时间比较长
Promise.all([p3, p4])
    .then((results) => {
        console.log('All results:', results);
    })
    .catch((error) => {
        console.error('One or more requests failed:', error);
    });
*/

Promise.allSettled([p3, p4])
    .then((results) => {
        console.log('AllSettled results:', results);
    });


// 模块3:async/await + fetch
async function getUser() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);   // ⚠️ 关键
    const user = await res.json();
    console.log(user.name);
  } catch (err) {
    console.error('出错了:', err.message);
  }
}

// async function main() {
//   await getUser();   // 等它完成
//   console.log('getUser 完成');
// }
// main();

// 把回调写法转成同步写法



