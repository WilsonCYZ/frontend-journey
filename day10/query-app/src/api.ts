import type { Post } from './types';

export async function fetchPosts(): Promise<Post[]> {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=30`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

export async function fetchPost(id: string): Promise<Post> {
    // 【注意】模版字符串，需要用反引号，模板字符串，${} 会求值， 而单纯的字符串字面量${} 不生效
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

/**
 * 提交POST表单
 * 注意：jsonplaceholder 是假接口：POST 会返回 201 和新对象（带 id），但不会真的保存。因此“更新缓存”这一步必须我们自己演一遍——正适合讲 Query 的缓存机制。
 * @param input post结构体
 * @returns post响应 
 */
export async function createPost(input: { title: string, body: string }) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}