type Category = '手机' | '配件';

interface Product {
  id: number;
  name: string;
  category: Category;
}

const products: Product[] = [
  { id: 1, name: 'iPhone', category: '手机' },
  { id: 2, name: '充电器', category: '配件' },
  { id: 3, name: '华为', category: '手机' }
];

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

// 类型：Record<'手机' | '配件', Product[]>
console.log(grouped.手机);    // [iPhone, 华为]
console.log(grouped.配件);    // [充电器]

// ❌ 编译报错：Argument of type '"不存在"' is not assignable to parameter of type '"手机" | "配件"'
// grouped['不存在'];