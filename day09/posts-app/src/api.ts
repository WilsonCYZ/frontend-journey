import type { Post } from './types';

export async function fetchPosts(): Promise<Post[]> {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=30`);
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

export async function fetchPost(id:string): Promise<Post> {
    // 【注意】模版字符串，需要用反引号，模板字符串，${} 会求值， 而单纯的字符串字面量${} 不生效
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}