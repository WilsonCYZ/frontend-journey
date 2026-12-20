const API = 'https://jsonplaceholder.typicode.com/posts?_limit=30';

// 记住全量数据，过滤后再渲染。
let allPosts = [];   // 模块级变量，保存原始数据

// 在 loadPosts 里调 renderPosts(posts)
function renderPosts(posts) {
  const list = document.querySelector('#list');
  list.innerHTML = '';                    // ⚠️ 先清空，否则每次都会追加

  posts.forEach(post => {
    // ① 造容器 <article class="card">
    const card = document.createElement('article');
    card.classList.add('card');

    // ② 造标题 <h3>，textContent = post.title
    const title = document.createElement('h3');
    title.textContent = post.title;
    card.appendChild(title);

    // ③ 造正文 <p>，textContent = post.body.slice(0, 80) + '…'
    const body = document.createElement('p');
    body.textContent = post.body.slice(0, 80) + '…';
    card.appendChild(body);

    // ④ 依次 append
    list.appendChild(card);
  });
}

const statusEl = document.querySelector('#status');

async function loadPosts() {
    statusEl.textContent = '加载中…';
    try {
        const res = await fetch(API);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const posts = await res.json();
        allPosts = posts;  // 保存全量数据
        renderPosts(posts);
        statusEl.textContent = posts.length === 0 ? '没有数据' : '';
    } catch (err) {
        console.error('出错了:', err.message);
        statusEl.textContent = `加载失败：${err.message}`;
        document.querySelector('#list').innerHTML = ''; 
    }
}

document.querySelector('#search').addEventListener('input', (e) => {
    // console.log('input 事件触发了');
    const keyword = e.target.value.trim().toLowerCase();
    const filteredPosts = allPosts.filter(post => post.title.toLowerCase().includes(keyword));
    renderPosts(filteredPosts);
    statusEl.textContent = filteredPosts.length === 0 ? '没有匹配的文章' : '';
});

document.querySelector('#reload').addEventListener('click', loadPosts);

loadPosts();
