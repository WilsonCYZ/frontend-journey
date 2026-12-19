const products = [
  { id: 1, name: '机械键盘', price: 399, stock: 12, category: '外设', tags: ['办公', '游戏'] },
  { id: 2, name: '无线鼠标', price: 129, stock: 0, category: '外设', tags: ['办公'] },
  { id: 3, name: '4K 显示器', price: 1899, stock: 5, category: '显示', tags: ['办公', '设计'] },
  { id: 4, name: '笔记本支架', price: 89, stock: 30, category: '配件', tags: [] },
  { id: 5, name: '降噪耳机', price: 999, stock: 8, category: '音频', tags: ['通勤', '游戏'] },
  { id: 6, name: 'USB-C 扩展坞', price: 219, stock: 3, category: '配件', tags: ['办公'] },
];

// （第 11 和第 12 题）提取groupByKey公共函数
const groupByKey = (array, key) => {
  return array.reduce(
    //   (acc, item) => {
    //   const group = item[key];
    //   if (!acc[group]) {
    //     acc[group] = [];
    //   }
    //   acc[group].push(item);
    //   return acc;
    // }, {}

    // ??= 是「空值赋值」运算符：左边是 null/undefined 才赋值
    (acc, item) => {
      (acc[item[key]] ??= []).push(item);
      return acc;
    }, {}
  );
};

// 1. 使用 `map` 方法，创建一个新的数组，包含所有产品的名称。
const getProductNames = () => {
  const productNames = products.map(product => product.name);
  console.log('======== Map begin ========');
  for (const name of productNames) {
    console.log(name);
  }
  console.log('======== Map end ========');
}
// getProductNames();

// 2. 使用 `filter` 方法，创建一个新的数组, 价格 < 200 的商品;
const filterCheapProducts = () => {
  const cheapProducts = products.filter(product => product.price < 200);
  console.log('======== Filter begin ========');
  for (const product of cheapProducts) {
    console.log(product.name);
  }
  console.log('======== Filter end ========');
}
// filterCheapProducts();

// 3. 使用 `reduce` 方法，计算所有商品的总库存量。
const reduceFunction = () => {
  const totalStock = products.reduce((accumulator, product) => accumulator + product.stock, 0);
  console.log('======== Reduce begin ========');
  console.log(`总库存量: ${totalStock}`);
  console.log('======== Reduce end ========');
}
// reduceFunction();

// 4. 使用 `reduce` 方法，计算所有商品的总价格。
const reduceTotalPriceFunction = () => {
  const totalVal = products.reduce((accumulator, product) => accumulator + product.price * product.stock, 0);
  console.log('======== Reduce 商品总价值 begin ========');
  console.log(`商品总价值: ${totalVal}`);
  console.log('======== Reduce 商品总价值 end ========');
}
// reduceTotalPriceFunction();

// 5. 使用`reduce` 方法，找出价格最高的商品。
const findMostExpensive = () => {
  const maxPriceProduct = products.reduce((maxProduct, product) => {
    return product.price > maxProduct.price ? product : maxProduct;
  }, products[0]);
  console.log('======== Reduce 最大价格商品 begin ========');
  console.log(`最大价格商品: ${maxPriceProduct.name}, 价格: ${maxPriceProduct.price}`);
  console.log('======== Reduce 最大价格商品 end ========');
}
// findMostExpensive();

// 6. 使用 `some`, 检查是否有任何商品的库存量为 0。
const someFunction = () => {
  const hasOutOfStock = products.some(product => product.stock === 0);
  console.log('======== Some begin ========');
  console.log(`是否有库存为 0 的商品: ${hasOutOfStock}`);
  console.log('======== Some end ========');
}
// someFunction();

// 7. 使用 `every`, 检查是否所有商品是否都保含标签。
const everyFunction = () => {
  const allHaveTags = products.every(product => product.tags != null && product.tags.length > 0);
  console.log('======== Every begin ========');
  console.log(`是否所有商品都有标签: ${allHaveTags}`);
  console.log('======== Every end ========');
}
// everyFunction();

// 8. 使用 `find`, 找出第一个配件类别的商品。
const findFunction = () => {
  //const firstAccessory = products.find(product => typeof product.category === 'string' && product.category.trim()  === '配件');
  const first = products.find(p => p.category === '配件');
  console.log(`第一个配件: ${first?.name ?? '未找到'}`);   // ← 注意这个 ?.
}
// findFunction();

// 9. 使用 `flatMap + set`, 找出所有商品的唯一标签。
const uniqueTagsFunction = () => {
  const uniqueTags = [...new Set(products.flatMap(product => product.tags))];
  console.log('======== Unique Tags begin ========');
  console.log(`所有商品的唯一标签: ${uniqueTags.join(', ')}`);
  console.log('======== Unique Tags end ========');
}
// uniqueTagsFunction();

// 10. 按价格降序，不改原数组
const sortByPriceDescending = () => {
  const sortedProducts = products.slice().sort((a, b) => b.price - a.price);
  console.log('======== Sort by Price (Descending) begin ========');
  for (const product of sortedProducts) {
    console.log(`${product.name}: ${product.price}`);
  }
  console.log('======== Sort by Price (Descending) end ========');
}
// sortByPriceDescending();

//11. 使用`reduce`方法， 按 category 分组为对象
const groupByCategoryFunction = () => {
  const groupedByCategory = groupByKey(products, 'category');
  console.log('======== Group by Category begin ========');
  for (const [category, productsList] of Object.entries(groupedByCategory)) {
    console.log(`${category}:`);
    for (const product of productsList) {
      console.log(`  - ${product.name}`);
    }
  }
  console.log('======== Group by Category end ========');
}
// groupByCategoryFunction();

// 12. 使用 `reduce` 方法，按 category 分组，计算每个分类的平均价格
const groupByCategoryAvgPriceFunction = () => {
  const groupedByCategory = groupByKey(products, 'category');
  console.log('======== Group by Category begin ========');
  for (const [category, productsList] of Object.entries(groupedByCategory)) {
    const totalPrice = productsList.reduce((sum, product) => sum + product.price, 0);
    const averagePrice = totalPrice / productsList.length;
    console.log(`${category}: 平均价格 - ${averagePrice.toFixed(2)}`);
  }
  console.log('======== Group by Category end ========');
}
// groupByCategoryAvgPriceFunction();

// 13. 使用 `forEach` 方法，打印每个商品的名称和价格
// React 里是硬性要求：列表渲染永远用 map，从不用 forEach。用 forEach 时需要自己准备容器，而 React 会自行处理渲染。
const printProductPriceFunction = () => {
  // const productNameList = [];
  // products.forEach(product => {
  //   productNameList.push(`商品: ${product.name}, 价格: ${product.price}`);
  // });
  // console.log(productNameList);
  const productNameList = products.map(p => `商品: ${p.name}, 价格: ${p.price}`);
  console.log(productNameList);
}
// printProductPriceFunction();

// 14. 用解构把 name 取成 title
const renameNameToTitleFunction = () => {
  const productsWithTitle = products.map(({ name, ...rest }) => ({ title: name, ...rest }));
  console.log('======== Rename name to title begin ========');
  productsWithTitle.forEach(product => {
    console.log(`标题: ${product.title}, 价格: ${product.price}`);
  });
  console.log('======== Rename name to title end ========');
}
// renameNameToTitleFunction();

// 每件加 discount: price*0.9，不改原数组	map + 展开
const discountProductsFunction = () => {
  console.log('======== Discount Products begin ========');
  //const discountProducts = products.map(({ price, ...rest }) => ({ price: price, discount: price * 0.9, ...rest }));
  const discountProducts = products.map(product => ({ ...product, discount: product.price * 0.9 }));
  discountProducts.forEach(product => {
    console.log(`商品: ${product.name}, 原价: ${product.price}, 折扣价: ${product.discount.toFixed(2)}`);
  });
  console.log('======== Discount Products end ========');
}
// discountProductsFunction();