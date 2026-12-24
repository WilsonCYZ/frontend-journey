import type { Post } from '../types';

interface PostItemProps {
    post: Post;
}

export default function PostItem({ post }: PostItemProps) {
    return (
        <article className="card">
            <h3>{post.title}</h3>
            <p>{post.body.slice(0, 80) + '…'}</p>
        </article>
    );
}