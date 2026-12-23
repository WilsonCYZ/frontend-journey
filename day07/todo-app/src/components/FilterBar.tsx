import type { Filter } from '../types';

interface FilterBarProps {
    filter: Filter;
    remaining: number;
    onSetFilter: (filter: Filter) => void; 
}

export default function FilterBar({ filter, remaining, onSetFilter }: FilterBarProps) {
    // const [filter, setFilter] = useState<Filter>('all');
    return (
        <div className="footer">
            <span id="count">{remaining} 个待办事项</span>
            <div className="filters">
                {/* 加了 as const：变成只读元组，类型是：readonly ['all', 'active', 'done'].
                于是 f 的类型是 'all' | 'active' | 'done'，正好就是 Filter */}
                {(['all', 'active', 'done'] as const).map(f => (
                    <button
                        // map 出来的每个元素都要有唯一 key，否则控制台警告。
                        key={f}
                        className={f === filter ? 'active' : ''}
                        onClick={() => onSetFilter(f)}
                    >
                        {/* 对象查表 */}
                        {/* 外面两个 {} 是 JSX 表达式，里面 { all: ..., ... } 是对象字面量，[f] 是方括号取属性。 */}
                        {/* 等价于 */}
                        {/* const LABELS = { all: '全部', active: '未完成', done: '已完成' };
                        LABELS[f] */}
                        {{ all: '全部', active: '未完成', done: '已完成' }[f]}
                    </button>
                ))}
            </div>
        </div>
    );
}