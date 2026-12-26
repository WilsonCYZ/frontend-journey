import { useSearchParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { useState } from 'react';
import PostList from '../components/PostList';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import { fetchPosts, createPost } from '../api';
import type { Post } from '../types';
import PostForm from '../components/PostForm';

export default function PostListPage() {

    /**
     * 把所有 Hook 都放在函数的最顶部
     * （useState / useQueryClient / useMutation / useSearchParams / useDebounce / useQuery），
     * 然后开始写 if、for 和回调。
     * 这就是 React 里 “Hooks 区域” 的惯例，也是 ESLint 规则 react-hooks/rules-of-hooks 检查的对象：
     */
    // const [title, setTitle] = useState('');
    // const [body, setBody] = useState('');
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: createPost,
        /*
        onSuccess: (newPost) => {
            // 缓存里的每条数据都必须有唯一的 id，因为 React 的 key 要使用它。
            const post = { ...newPost, id: Date.now() };   // 本地唯一 id
            // 直接改缓存：把新文章插到最前面
            // @param queryKey — The query key to set data for.
            // @param updater
            // Either the new data, or a function that receives the current data (which may be undefined) 
            // and returns the new data. The new data can be null if the query data type includes null.
            queryClient.setQueryData<Post[]>(['posts'], (old = []) => [post, ...old]);
        }
        */
       onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),    
    });

    const [searchParams] = useSearchParams();
    const keyword = searchParams.get('q') ?? '';
    const debouncedKeyword = useDebounce(keyword, 300);

    // 解构userQuery对象
    // data取别名posts, 默认空数组
    const { data: posts = [], isPending, isError, error } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts
    });

    if (isPending) return <p>加载中…</p>;
    if (isError) return <p>加载失败：{error.message}</p>;

    const visible = posts.filter(p =>
        p.title.toLowerCase().includes(debouncedKeyword.toLowerCase())
    );


    return (
        <>
            <SearchBar />

            <PostForm
                onSubmit={(title, body) => mutation.mutate({ title, body })}
                isPending={mutation.isPending}
                error={mutation.error}
            />

            {visible.length > 0 ? <PostList posts={visible} /> : <p>没有匹配的文章</p>}
        </>
    );
}