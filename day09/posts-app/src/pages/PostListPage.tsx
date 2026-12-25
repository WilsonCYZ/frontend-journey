import { useLoaderData, useSearchParams } from 'react-router-dom';
import PostList from '../components/PostList';
import { useDebounce } from '../hooks/useDebounce';
import type { Post } from '../types';
import SearchBar from '../components/SearchBar';

export default function PostListPage() {
    const [searchParams] = useSearchParams();
    const keyword = searchParams.get('q') ?? '';
    const debouncedKeyword = useDebounce(keyword, 300);
    // 加载数据hook
    //const state = usePosts();
    const posts = useLoaderData() as Post[];

    const visible = posts.filter(p =>
        p.title.toLowerCase().includes(debouncedKeyword.toLowerCase())
    );
    return (
        <>
            <SearchBar />
            {visible.length > 0 ? <PostList posts={visible} /> : <p>没有匹配的文章</p>}
        </>
    );
}