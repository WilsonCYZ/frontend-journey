import type { Todo } from '../types';
import TodoItem from './TodoItem';

interface TodoListProps {
    visible: Todo[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}

export default function TodoList({ visible, onToggle, onDelete }: TodoListProps) {
    return (
        <ul id="list">
            {visible.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
            {visible.length === 0 && <li className="empty">暂无待办事项</li>}
        </ul>
    );
}

