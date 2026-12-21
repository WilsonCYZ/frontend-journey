// document.querySelector('#test').addEventListener('click', (e) => {
//   console.log(e.target);          // 真正被点到的元素（可能是里面的 span）
//   console.log(e.currentTarget);   // 绑定监听的那个元素
// });


// 练习：根据当前界面给一个事件委托例子
document.querySelector('#list').addEventListener('click', (e) => {
    // 从被点元素往下找最近的 #test
    const btn = e.target.closest('button');
    if (!btn) return;                        // 点的是空白处，忽略
    const id = btn.dataset.id;  
    console.log(`你点击了 ${id} 按钮`);
});
