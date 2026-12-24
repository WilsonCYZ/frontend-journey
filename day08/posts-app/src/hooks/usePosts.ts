import { useEffect, useState } from 'react';
// 类型（types）
import type { Post, PostsState } from '../types';

export function usePosts(limit = 30): PostsState {
  const [state, setState] = useState<PostsState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_limit=${limit}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const posts = (await res.json()) as Post[];
        setState({ status: 'success', posts });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : '未知错误',
        });
      }
    }

    load();
    return () => controller.abort();
  }, [limit]);      // ← limit 变了就重新请求

  return state;
}