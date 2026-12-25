import { useSearchParams } from 'react-router-dom';

// interface SearchBarProps {
//     keyword: string;
//     onSetKeyword: (keyword: string) => void;
// }

export default function SearchBar() {
    const [searchParams, setSearchParams] = useSearchParams();
    const keyword = searchParams.get('q') ?? '';
    return (
        // 输入框不要输入防抖的 值，否则会延迟请求
        <div className="search-row">
            <input value={keyword} 
            onChange={(e) => setSearchParams(e.target.value ? { q: e.target.value } : {})}
                placeholder="搜索标题…" />
        </div>
    );
}