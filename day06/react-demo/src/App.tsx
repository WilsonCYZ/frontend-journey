import ProductCard from './ProductCard';
import Counter  from './Counter';
import TextInput from './TextInput';

function App() {

  return (
    // <>...</> 是 Fragment 的简写，它不会在页面上产生任何 DOM 节点——只是个“语法容器”，用来把多个元素打包成一个。
    <>
      <div className="cards">
        <ProductCard name="机械键盘" price={399} tags={['办公', '游戏']} />
        <ProductCard name="无线鼠标" price={129} />
        <ProductCard name="4K 显示器" price={1899} tags={['办公', '设计']} />
      </div>

      <Counter />
      <TextInput />
    </>
  );
}

export default App;