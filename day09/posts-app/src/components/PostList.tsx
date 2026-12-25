import PostItem from './PostItem';
import type { Post } from '../types';

interface PostListProps {
    posts: Post[];
}

export default function PostList({ posts }: PostListProps) {
    return (

        <div id="list" className="grid">
            {posts.map(post => (
                <PostItem
                    key={post.id}
                    post={post}
                />
            ))}
        </div>

    );
}