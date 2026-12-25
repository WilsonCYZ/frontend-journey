import { useLoaderData, useParams } from 'react-router-dom';
import type { Post } from '../types';

export default function PostDetailPage() {
    const { id } = useParams<{ id: string }>();
    const post = useLoaderData() as Post;

    return (
        <article>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
            <small>ID: {id}</small>
        </article>
    );
}