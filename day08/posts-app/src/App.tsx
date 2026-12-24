import { useState } from 'react'
import PostList from './components/PostList';
import SearchBar from './components/SearchBar';
import { useDebounce } from './hooks/useDebounce'
import { usePosts } from './hooks/usePosts';

function App() {
  const [keyword, setKeyword] = useState('');
  const debouncedKeyword = useDebounce(keyword, 300);

  // 数据层（hooks） 业务类型（types）
  const state = usePosts(); 

  const visible = state.status === 'success'
    ? state.posts.filter(p => p.title.toLowerCase().includes(debouncedKeyword.toLowerCase()))
    : [];

  return (
    <>
      {/* 展示层（components） */}
      <SearchBar keyword={keyword} onSetKeyword={setKeyword}/>

      <div>
        {state.status === 'loading' && <p>加载中…</p>}

        {state.status === 'success' && (
          visible.length > 0
            ? <PostList posts={visible} />
            : <p>没有匹配的文章</p>
        )}

        {state.status === 'error' && <p>失败：{state.message}</p>}
      </div>
    </>)
}




export default App
