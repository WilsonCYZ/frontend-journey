import type { Post } from '../types';
import { Link } from 'react-router-dom';

interface PostItemProps {
    post: Post;
}

export default function PostItem({ post }: PostItemProps) {
    return (
        <Link to={`/posts/${post.id}`} className="card-link">
            <article className="card">
                <h3>{post.title}</h3>
                <p>{post.body.slice(0, 80) + '…'}</p>
            </article>
        </Link>
    );
}