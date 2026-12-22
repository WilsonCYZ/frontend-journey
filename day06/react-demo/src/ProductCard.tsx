interface ProductCardProps {
    name: string;
    price: number;
    tags?: string[];        // 可选属性
}

export default function ProductCard({ name, price, tags = [] }: ProductCardProps) {
    return (
        <div className="card">
            <h3>{name}</h3>
            <p>¥{price}</p>
            {tags.length > 0 && <span>{tags.join(' / ')}</span>}
        </div>
    );
}