export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

// 三态：互斥的三种可能
export type PostsState =
    | { status: 'loading' }
    | { status: 'success'; posts: Post[] }
    | { status: 'error'; message: string };