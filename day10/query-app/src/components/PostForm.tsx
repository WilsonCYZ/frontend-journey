import { useState } from 'react';

interface PostFormProps {
    onSubmit: (title: string, body: string) => void;
    isPending: boolean;
    error: Error | null;
}

export default function PostForm({ onSubmit, isPending, error }: PostFormProps) {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');

    return (
        <div className="post-form">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    const t = title.trim();
                    if (!t) return;
                    const b = body.trim();
                    if (!b) return;
                    onSubmit(t, b);
                    setTitle('');
                    setBody('');
                }}
            >
                <input
                    value={title}
                    required
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="文章标题…"
                />

                <input
                    value={body}
                    required
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="文章内容…"
                />

                {/* 提交中，使得按钮失效 */}
                <button type="submit" disabled={isPending}>
                    {isPending ? '提交中…' : '新建文章'}
                </button>
            </form>
            {error && <p>提交失败：{error.message}</p>}
        </div>
    );
}