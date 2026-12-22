import ProductCard from './ProductCard';

function App() {
  const name = 'Chris';
  const list = ['吃饭', '学习', '睡觉'];

  return (
    // <>...</> 是 Fragment 的简写，它不会在页面上产生任何 DOM 节点——只是个“语法容器”，用来把多个元素打包成一个。
    <>
      <div className="cards">
        <ProductCard name="机械键盘" price={399} tags={['办公', '游戏']} />
        <ProductCard name="无线鼠标" price={129} />
        <ProductCard name="4K 显示器" price={1899} tags={['办公', '设计']} />
      </div>

      <div className="app">
        {/* class 是 JS 保留字 */}
        {/* <div class="app"> */}
        <h1><Card /> {name}</h1>
        {/* 规则1：表达式渲染 */}
        {/* <p>{1 + 1}</p> */}
        {/* if 是语句，不能写在表达式位置 */}
        {/* <p>{if (true) {}}</p> */}

        {/* 条件渲染 */}
        {/* style 要传对象 */}
        <p style={{ color: 'red' }}>{list.length > 0 ? '有任务' : '没有任务'}</p>

        {/* 列表渲染 —— 必须有 key */}
        <ul>
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <button onClick={() => console.log('hi')}>Click me</button>
      </div>
    </>
  );
}

function Card() { return 'Hi' }

export default App;