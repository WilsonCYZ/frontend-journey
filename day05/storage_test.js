import storage from './storage.js';

// 1. 存字符串
storage.set('token', 'abc123');
console.log(storage.get('token'));

// 2. 存对象
storage.set('user', { id: 1, name: '张三' });
console.log(storage.get('user'));   // { id: 1, name: '张三' }

// 3. 存数组
storage.set('cart', [{ id: 1, qty: 2 }]);
console.log(storage.get('cart'));               // [{ id: 1, qty: 2 }]

// 4. 带过期时间（10 秒后过期）
storage.set('captcha', '8888', 10 * 1000);
console.log(storage.get('captcha'));            // '8888'（10 秒内）
// 10 秒后
setTimeout(() => {
  console.log('12 秒后读:', storage.get('captcha'));  // null
}, 12000);

// 5. 默认值
console.log(storage.get('notExist', '默认'));   // '默认'

// 6. 删除 / 清空
storage.remove('token');
storage.clear();

// 7. 判断存在
console.log(storage.has('user'));               // true / false