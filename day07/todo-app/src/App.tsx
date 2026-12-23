import { useState, useEffect } from 'react'
import type { Todo, Filter } from './types';

import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';

function App() {
  // 父组件需要保持todo清单
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const raw = localStorage.getItem('todos');
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });
  // 父组件需要知道过滤的选择
  const [filter, setFilter] = useState<Filter>('all');
  // 父组件无需要知道输入的文本，移到了子组件TodoForm
  // const [text, setText] = useState(''); 

  // useEffect 的好处是把“todos 变了就保存”这条例写在一处，和 React 的声明式思维一致。
  // 在 React 里就是“我声明一下，状态变了就自动做”。
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    setTodos(prev => [...prev, { id: Date.now(), title, done: false }]);
  };

  const toggleTodo = (id: number) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  // 注意：visible 和 remaining 不是 useState，它们是派生状态：每次渲染时通过 todos 和 filter 临时计算。
  // [[能算出来的就不要存储!!!!!!!]]
  const visible = todos.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });
  const remaining = todos.filter(t => !t.done).length;

  return (
    <>
      {/* input 的值放在 state 里，不需要再读取 input.value。直接使用 text 状态即可 */}
      <TodoForm onAdd={addTodo} />

      <TodoList
        visible={visible}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />

      <FilterBar
        filter={filter}
        remaining={remaining}
        onSetFilter={setFilter}
      />
    </>
  )
}

export default App
