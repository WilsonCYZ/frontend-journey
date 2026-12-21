/**
 * 1. todos 数组就是唯一数据源。界面只由它渲染得出，不要反过来从 DOM 读取数据。
 * 2. 所有操作只改 todos，改完调用 save() 和 render()。
 * 3. render() 必须只负责渲染
 */
// 测试数据
const DEFAULT_TODOS = [
    { id: 1, title: '吃饭', done: true },
    { id: 2, title: '学习', done: false },
    { id: 3, title: '睡觉', done: false }
];

// ── 状态 ──────────────────────────
let todos = loadTodos();     // [{ id, title, done }]
let filter = 'all';          // all | active | done



// ── 持久化 ────────────────────────
// 函数声明会提升（hoisting），整个函数体在代码执行前就已经存在了
function loadTodos() {
    // 从 localStorage 读，try/catch 兜底，返回 []
    try {
        const todos = JSON.parse(localStorage.getItem('todos'));
        return Array.isArray(todos) ? todos : DEFAULT_TODOS;
    } catch (e) {
        return DEFAULT_TODOS;
    }
}

function save() {
    localStorage.setItem('todos', JSON.stringify(todos))
}

// ── 渲染（纯函数）──────────────────
function render() {
    // 1. 按 filter 过滤出要显示的数组
    const visible = todos.filter(t => {
        if (filter === 'active') return !t.done;
        if (filter === 'done') return t.done;
        return true;              // all
    });
    // 2. 清空 #list
    const list = document.querySelector('#list');
    list.innerHTML = '';
    // 3. 逐条创建 li（checkbox + 文本 + 删除按钮，删除按钮带 data-id）
    visible.forEach(todo => {
        const li = document.createElement('li');
        li.dataset.id = todo.id;
        if (todo.done) li.classList.add('done');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.done;

        const span = document.createElement('span');
        span.textContent = todo.title;

        const del = document.createElement('button');
        del.className = 'del';        // 给事件委托用
        del.textContent = '删除';

        li.append(checkbox, span, del);   // append 可以一次传多个
        list.append(li);
    });
    // 4. 更新剩余计数
    const remaining = todos.filter(t => !t.done).length;
    document.querySelector('#count').textContent = `${remaining} 个待办事项`;
    // 5. 空列表时显示提示
    if (visible.length === 0) {
        list.innerHTML = '<li class="empty">暂无待办事项</li>';
    }

    document.querySelectorAll('.filters button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
}

// ── 业务操作（改数据 → 存 → 渲染）──
function addTodo(title) {
    // todos.push({ id: Date.now(), title, done: false });   // 或 crypto.randomUUID()
    todos = [...todos, { id: Date.now(), title, done: false }];
    save(); render();
}

// 用 map / filter 生成新数组并重新赋值给 todos，而不是在原数组上修改。
/* 找到 → 取反 done → save → render */
function toggleTodo(id) {
    todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
    save(); render();
}

/* filter 掉 → save → render */
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    save(); render();
}

// ── 事件（只绑一次）────────────────
document.querySelector('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.querySelector('#input');
    const title = input.value.trim();
    if (!title) return;
    addTodo(title);
    input.value = '';
});

// 勾选 + 删除
document.querySelector('#list').addEventListener('click', (e) => {
    // closest('li[data-id]') —— 从被点元素【往上】找【最近的】带 data-id 的 li。这样点在 checkbox 上、文本上、删除按钮上，都能拿到同一条 todo。
    const li = e.target.closest('li[data-id]');
    if (!li) return;
    // 通过 li.dataset.id 获取 id，注意是字符串，要转成数字
    const id = Number(li.dataset.id);

    // e.target.matches(选择器) —— 判断“被点的元素是不是某个东西”。比用 classList.contains 更直观。
    if (e.target.matches('.del')) {
        deleteTodo(id);
    } else if (e.target.matches('input[type="checkbox"]')) {
        toggleTodo(id);
    }
});

// 筛选按钮也用委托
document.querySelector('.filters').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    filter = btn.dataset.filter;
    render();
});

// ④ 清除已完成
document.querySelector('#clear').addEventListener('click', () => {
    todos = todos.filter(t => !t.done);
    save();
    render();
});

render();