import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchPost } from '../api';

export default function PostDetailPage() {
    const { id } = useParams<{ id: string }>();
    // const post = useLoaderData() as Post;
    const { data: post, isPending, isError, error } = useQuery({
        queryKey: ['post', id],
        // 带参数的Promise, 需要赋值一个指针函数
        queryFn: () => fetchPost(id!),
        enabled: !!id  // id 为 undefined 时不发请求
    });

    // 1. 加载中
    if (isPending) return <p>加载中...</p>;

    // 2. 请求失败
    if (isError) return <p>出错了：{error.message}</p>;

    // 3. 兜底（有些配置下 data 仍可能是 undefined，帮助 TS 收窄）
    if (!post) return <p>没有数据</p>;

    return (
        <article>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
            <small>ID: {id}</small>
        </article>
    );
}