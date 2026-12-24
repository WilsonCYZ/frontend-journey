interface SearchBarProps {
    keyword: string;
    onSetKeyword: (keyword: string) => void;
}

export default function SearchBar({keyword, onSetKeyword}: SearchBarProps) {
    // const [keyword, setKeyword] = useState('');
    return (
        <input value={keyword} onChange={(e) => onSetKeyword(e.target.value)}
            placeholder="搜索标题…" />
    );
}