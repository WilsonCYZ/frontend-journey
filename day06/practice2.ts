interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    category: '外设' | '显示' | '配件' | '音频';
    tags: string[];
}

const products: Product[] = [
    { id: 1, name: '机械键盘', price: 399, stock: 12, category: '外设', tags: ['办公', '游戏'] },
    { id: 2, name: '无线鼠标', price: 129, stock: 0, category: '外设', tags: ['办公'] },
    { id: 3, name: '4K 显示器', price: 1899, stock: 5, category: '显示', tags: ['办公', '设计'] },
    { id: 4, name: '笔记本支架', price: 89, stock: 30, category: '配件', tags: [] },
    { id: 5, name: '降噪耳机', price: 999, stock: 8, category: '音频', tags: ['通勤', '游戏'] },
    { id: 6, name: 'USB-C 扩展坞', price: 219, stock: 3, category: '配件', tags: ['办公'] },
];

// 1. 所有商品名：string[]
const productNames: string[] = products.map(product => product.name);
console.log(productNames);
// ['机械键盘', '无线鼠标', '4K 显示器', '笔记本支架', '降噪耳机', 'USB-C 扩展坞']

// 2. 价格 < 200：Product[]
const affordableProducts: Product[] = products.filter(product => product.price < 200);
console.log(affordableProducts);

// 3. 总库存：number
const totalStock: number = products.reduce((sum, product) => sum + product.stock, 0);
console.log(totalStock);
// 58

// 4. 最贵商品：Product（注意空数组情况要返回 Product | undefined）
// 4.1 使用 reduce 方法
// reduce<Product | undefined>(...)：显式告诉 TS 累加器类型是 Product | undefined，否则会推断错；
// if (!prev) return curr：处理第一次 prev 为 undefined 的情况，避免 prev.price 报错。
const mostExpensiveProduct: Product | undefined = products.reduce<Product | undefined>(
    (prev, curr) => {
        if (!prev) return curr;              // 第一次：prev 是 undefined，直接取 curr
        return curr.price > prev.price ? curr : prev;
    },
    undefined
);
console.log(mostExpensiveProduct);
// { id: 3, name: '4K 显示器', price: 1899, stock: 5, category: '显示', tags: ['办公', '设计'] }

// 4.2 toSorted + at(0)（ES2023，最简洁）
const mostExpensiveProduct2: Product | undefined = products.toSorted((a, b) => b.price - a.price).at(0);
console.log(mostExpensiveProduct2);
// { id: 3, name: '4K 显示器', price: 1899, stock: 5, category: '显示', tags: ['办公', '设计'] }

// 5. 按 category 分组：Record<Product['category'], Product[]>
const productsByCategory: Record<Product['category'], Product[]> = products.reduce((acc, product) => {
    (acc[product.category] ??= []).push(product);
    return acc;
}, {} as Record<Product['category'], Product[]>);
console.log(productsByCategory);
// { 外设: [...], 显示: [...], 配件: [...], 音频: [...] }

function groupBy<T, K extends string>(
    list: T[],
    getKey: (item: T) => K
): Record<K, T[]> {
    return list.reduce((acc, item) => {
        const key = getKey(item);
        (acc[key] ??= []).push(item);
        return acc;
    }, {} as Record<K, T[]>);
}
const grouped = groupBy(products, p => p.category); 
console.log(grouped);
// { 外设: [...], 显示: [...], 配件: [...], 音频: [...] }

// 6. 加折扣字段，返回新类型（提示：type Discounted = Product & { discount: number }）
// 定义新类型 Discounted交叉类型 &，继承 Product 并添加 discount 字段
type Discounted = Product & { discount: number };
// 使用 map 方法创建一个新的数组，包含折扣字段
const discountedProducts: Discounted[] = products.map(product => ({
    ...product,
    discount: product.price * 0.1 // 假设折扣为10%
}));
console.log(discountedProducts);