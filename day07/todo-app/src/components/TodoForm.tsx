import { useState } from 'react';

interface TodoFormProps {
    onAdd: (title: string) => void;     // ← 父组件要传进来的“插槽”
}

export default function TodoForm({ onAdd }: TodoFormProps) {
    const [text, setText] = useState('');


    // 注意这里的变化：text 这个状态从 App 搬进了 TodoForm。

    // 状态应该放在哪里：放在“最接近使用它的组件”里。
    // text 只有这个输入框在用，App 根本不需要知道用户正在输入什么，所以它应该待在 TodoForm 里。
    // App 只需要收到“要添加一条什么标题”这个结果，也就是 onAdd 的回调。
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                const title = text.trim();
                if (!title) return;
                onAdd(title);        // ← 调用父组件传下来的函数
                setText('');
            }}
        >
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="要做什么？"
            />
            <button type="submit">添加</button>
        </form>
    );
}