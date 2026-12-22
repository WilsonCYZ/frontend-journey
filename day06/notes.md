## 模块1： TS
# TypeScript 基础语法速查

> 核心一句话：**TS = JS + 静态类型系统**。类型只在编译期存在，编译后全部擦除，运行时还是 JS。

---

## 0. 环境与运行

```bash
# 安装
npm i -D typescript

# 编译
npx tsc demo.ts --target ES2021 --module commonjs --strict

# 直接运行（推荐）
npx tsx demo.ts

# 类型检查不产出文件
npx tsc --noEmit
```

`tsconfig.json` 最小配置：

```json
{
  "compilerOptions": {
    "target": "ES2021",
    "module": "commonjs",
    "strict": true,
    "outDir": "dist",
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

---

## 1. 基本类型

```ts
// 原始类型
let isDone: boolean = false;
let age: number = 18;
let name: string = '张三';
let big: bigint = 100n;
let sym: symbol = Symbol('id');

// 特殊
let u: undefined = undefined;
let n: null = null;

// 任意类型（尽量少用）
let anyVal: any = 123;
anyVal = 'hello';     // 不报错，失去类型检查

// 未知类型（比 any 安全）
let unknownVal: unknown = 123;
// unknownVal.toFixed();  // ❌ 必须先收窄
if (typeof unknownVal === 'number') {
  unknownVal.toFixed();  // ✅
}

// 永不返回
function fail(msg: string): never {
  throw new Error(msg);
}

// 无返回值
function log(msg: string): void {
  console.log(msg);
}
```

### 类型推断

```ts
let a = 1;            // 推断 number
let b = 'hello';      // 推断 string
let c = [1, 2, 3];    // 推断 number[]
const d = 1;          // 字面量类型 1（const 特殊）
```

---

## 2. 数组与元组

```ts
// 数组
let nums: number[] = [1, 2, 3];
let strs: Array<string> = ['a', 'b'];   // 等价写法

// 只读数组
let ro: readonly number[] = [1, 2, 3];
// ro.push(4);  // ❌

// 元组：长度和每项类型都固定
let tuple: [string, number] = ['张三', 18];
let tuple2: [string, number?] = ['张三'];        // 可选
let tuple3: [string, ...number[]] = ['a', 1, 2]; // 剩余

// 具名元组
let point: [x: number, y: number] = [10, 20];
```

---

## 3. 对象类型

```ts
// 内联对象类型
let user: { name: string; age: number } = { name: '张三', age: 18 };

// 可选属性
let u2: { name: string; age?: number } = { name: '张三' };

// 只读属性
let u3: { readonly id: number } = { id: 1 };
// u3.id = 2;  // ❌

// 索引签名
let dict: { [key: string]: number } = { a: 1, b: 2 };
let dict2: Record<string, number> = { a: 1, b: 2 };
```

---

## 4. 联合、交叉、字面量

### 联合类型 `|`

```ts
let id: string | number;
id = 'abc';
id = 123;
// id = true;  // ❌

// 字面量联合（枚举替代品）
type Category = '外设' | '显示' | '配件' | '音频';

let c: Category = '外设';
// c = '其他';  // ❌
```

### 交叉类型 `&`

```ts
type A = { a: string };
type B = { b: number };
type AB = A & B;

const ab: AB = { a: 'x', b: 1 };
```

### 类型别名 `type`

```ts
type ID = string | number;
type Point = { x: number; y: number };
type Callback = (err: Error | null, data?: string) => void;
```

---

## 5. interface vs type

| 特性 | `interface` | `type` |
|------|-------------|--------|
| 描述对象 | ✅ | ✅ |
| 联合/交叉 | ❌ 不能直接定义 | ✅ |
| 声明合并 | ✅ 同名自动合并 | ❌ |
| 继承 | `extends` | `&` |
| 映射类型 | ❌ | ✅ |
| 实现类 | `implements` | `implements` |

```ts
// interface：适合描述对象、类契约、需要合并
interface User {
  id: number;
  name: string;
  greet(): string;
}

interface User {          // 声明合并，自动合并到上面
  age?: number;
}

interface Admin extends User {
  role: 'admin';
}

// type：适合联合、交叉、工具类型、函数类型
type Result<T> = { ok: true; data: T } | { ok: false; error: string };
type Fn = (a: number) => void;
```

**经验规则：对象/类契约用 `interface`，其余用 `type`。**

---

## 6. 函数类型

```ts
// 函数声明
function add(a: number, b: number): number {
  return a + b;
}

// 箭头函数
const mul = (a: number, b: number): number => a * b;

// 可选参数
function f(a: number, b?: number) {}

// 默认参数
function g(a: number, b = 10) {}

// 剩余参数
function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}

// 函数类型注解
let fn: (a: number, b: number) => number;
fn = (x, y) => x + y;   // 参数类型自动推断

// 重载
function parse(x: string): number;
function parse(x: number): string;
function parse(x: string | number): string | number {
  return typeof x === 'string' ? Number(x) : String(x);
}
```

---

## 7. 枚举 enum

```ts
// 数字枚举
enum Direction {
  Up,      // 0
  Down,    // 1
  Left,    // 2
  Right    // 3
}

// 字符串枚举（推荐，可读性好）
enum Status {
  Pending = 'pending',
  Success = 'success',
  Failed = 'failed'
}

// const enum：编译期内联，不产生运行时对象
const enum Color {
  Red = 'red',
  Green = 'green'
}
```

> 现代项目里很多团队用**字面量联合 + `as const` 对象**替代 enum：
>
> ```ts
> const STATUS = {
>   PENDING: 'pending',
>   SUCCESS: 'success'
> } as const;
> type Status = typeof STATUS[keyof typeof STATUS];  // 'pending' | 'success'
> ```

---

## 8. 泛型

### 函数泛型

```ts
function identity<T>(arg: T): T {
  return arg;
}

identity(1);          // T = number
identity('a');        // T = string
identity<number>('1');// ❌ 显式指定 number，'1' 不匹配
```

### 泛型约束

```ts
// extends 约束：T 必须有 length 属性
function len<T extends { length: number }>(x: T): number {
  return x.length;
}
len('abc');    // ✅
len([1, 2]);   // ✅
len(123);      // ❌

// keyof 约束
function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { name: '张三', age: 18 };
get(user, 'name');   // string
get(user, 'age');    // number
// get(user, 'xxx'); // ❌
```

### 泛型默认值

```ts
interface Box<T = string> {
  value: T;
}
const b1: Box = { value: 'a' };     // T = string
const b2: Box<number> = { value: 1 };
```

### 接口/类泛型

```ts
interface List<T> {
  items: T[];
  add(item: T): void;
}

class Stack<T> {
  private items: T[] = [];
  push(item: T) { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
}

const s = new Stack<number>();
s.push(1);
```

---

## 9. 类型断言与收窄

### 断言 `as`

```ts
const el = document.getElementById('app') as HTMLDivElement;
el.style.color = 'red';

// 双重断言（不推荐，绕过类型检查）
const x = ('abc' as unknown) as number;

// 非空断言 !
const el2 = document.getElementById('app')!;   // 断言非 null

// 确定赋值断言
let value!: number;
```

### 类型守卫

```ts
// typeof
function f(x: string | number) {
  if (typeof x === 'string') {
    x.toUpperCase();   // 收窄为 string
  } else {
    x.toFixed();       // 收窄为 number
  }
}

// instanceof
function g(x: Date | string) {
  if (x instanceof Date) {
    x.getTime();
  }
}

// in
type A = { a: string };
type B = { b: number };
function h(x: A | B) {
  if ('a' in x) {
    x.a;   // 收窄为 A
  } else {
    x.b;   // 收窄为 B
  }
}

// 自定义类型谓词
function isString(x: unknown): x is string {
  return typeof x === 'string';
}
function i(x: unknown) {
  if (isString(x)) {
    x.toUpperCase();   // ✅
  }
}

// 字面量收窄
type Status = 'pending' | 'success' | 'failed';
function j(s: Status) {
  if (s === 'success') {
    // s 收窄为 'success'
  }
}
```

### 可辨识联合（Discriminated Union）

```ts
type Result =
  | { kind: 'ok'; data: string }
  | { kind: 'error'; message: string };

function handle(r: Result) {
  if (r.kind === 'ok') {
    console.log(r.data);       // ✅ 收窄
  } else {
    console.log(r.message);    // ✅
  }
}
```

---

## 10. 工具类型（内置）

```ts
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

// Partial：所有属性可选
type PartialUser = Partial<User>;

// Required：所有属性必填
type RequiredUser = Required<User>;

// Readonly：所有属性只读
type ReadonlyUser = Readonly<User>;

// Pick：挑几个属性
type UserName = Pick<User, 'id' | 'name'>;
// { id: number; name: string }

// Omit：去掉几个属性
type UserNoEmail = Omit<User, 'email'>;

// Record：构造键值对象
type CategoryMap = Record<'手机' | '配件', User[]>;
// { 手机: User[]; 配件: User[] }

// Exclude / Extract：从联合里排除/提取
type T1 = Exclude<'a' | 'b' | 'c', 'a'>;   // 'b' | 'c'
type T2 = Extract<'a' | 'b' | 'c', 'a' | 'b'>;  // 'a' | 'b'

// NonNullable：去掉 null/undefined
type T3 = NonNullable<string | null | undefined>;  // string

// ReturnType / Parameters
function foo(a: number, b: string): boolean { return true; }
type R = ReturnType<typeof foo>;      // boolean
type P = Parameters<typeof foo>;      // [number, string]

// Awaited：解开 Promise
type Data = Awaited<Promise<string>>;  // string
```

---

## 11. 类

```ts
class Person {
  // 修饰符
  public name: string;          // 默认就是 public
  private age: number;          // 仅类内部可访问
  protected email: string;      // 类和子类可访问
  readonly id: number;          // 只读
  static count = 0;             // 静态属性

  constructor(name: string, age: number, email: string, id: number) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.id = id;
    Person.count++;
  }

  greet(): string {
    return `你好，${this.name}`;
  }
}

// 参数属性：构造函数参数直接声明为属性（简写）
class User {
  constructor(
    public name: string,
    private age: number,
    readonly id: number
  ) {}
}
// 等价于上面 constructor 里逐个 this.xxx = xxx

// 继承
class Student extends Person {
  constructor(name: string, age: number, email: string, id: number) {
    super(name, age, email, id);
  }
  study() { return `${this.name} 在学习`; }
}

// 抽象类
abstract class Shape {
  abstract area(): number;      // 子类必须实现
  describe() { return `面积：${this.area()}`; }
}

class Circle extends Shape {
  constructor(private r: number) { super(); }
  area() { return Math.PI * this.r * this.r; }
}

// 实现接口
interface Greetable {
  greet(): string;
}
class Dog implements Greetable {
  greet() { return '汪汪'; }
}

// 私有字段（ES2022，运行时真正私有）
class Secret {
  #key = 'abc';
  getKey() { return this.#key; }
}
```

---

## 12. 模块

```ts
// 命名导出
export const add = (a: number, b: number) => a + b;
export function sub(a: number, b: number) { return a - b; }
export interface User { name: string; }

// 默认导出
export default class App {}

// 导入
import App, { add, sub, type User } from './app';

// 全部导入
import * as app from './app';

// 仅类型导入（编译后完全擦除）
import type { User } from './types';
```

---

## 13. 常用配置项说明

```json
{
  "compilerOptions": {
    "strict": true,              // 开启所有严格检查（强烈推荐）
    "noImplicitAny": true,       // 隐式 any 报错
    "strictNullChecks": true,    // null/undefined 必须显式处理
    "noUnusedLocals": true,      // 未使用的局部变量报错
    "noUnusedParameters": true,  // 未使用的参数报错
    "noImplicitReturns": true,   // 函数某些分支没 return 报错
    "noUncheckedIndexedAccess": true, // 索引访问返回 T | undefined
    "target": "ES2021",          // 编译目标
    "module": "commonjs",        // 模块系统
    "lib": ["ES2021", "DOM"],    // 可用库
    "outDir": "dist",
    "rootDir": "src",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "sourceMap": true,
    "declaration": true          // 生成 .d.ts
  }
}
```

---

## 14. 常见报错速查

| 报错 | 原因 | 解决 |
|------|------|------|
| `Type 'X' is not assignable to type 'Y'` | 类型不匹配 | 检查赋值/传参类型 |
| `Object is possibly 'undefined'` | strictNullChecks 下可能为空 | 用 `?.`、`if` 判空或 `!` |
| `Property 'x' does not exist on type 'T'` | 类型上没有该属性 | 检查定义或断言/收窄 |
| `Cannot find name 'xxx'` | 未声明/缺类型库 | 装 `@types/xxx` 或检查导入 |
| `Argument of type 'X' is not assignable...` | 函数参数类型不符 | 看函数签名 |
| `'x' is possibly 'null'` | 同上 | 判空或非空断言 |
| `Implicitly has an 'any' type` | 参数没标类型且推断不出 | 显式标类型 |
| `Cannot use import statement outside a module` | ESM 在 CJS 环境运行 | 配 `"type": "module"` 或换工具 |

---

## 15. 学习路径建议

1. **基础类型 + 类型注解 + 推断**：先会标类型；
2. **interface / type / 联合 / 交叉**：会描述数据结构；
3. **函数类型 + 泛型基础**：会写可复用的工具函数；
4. **类型收窄（typeof / in / instanceof / is）**：会处理联合类型；
5. **工具类型（Partial / Pick / Omit / Record）**：会写业务类型；
6. **泛型约束 + keyof + 映射类型**：读懂库的类型定义；
7. **类 + 修饰符 + 接口实现**：面向对象/框架里用。

> 核心习惯：**开 `strict`，少用 `any`，多用 `unknown` + 收窄，类型能推断就不手写。**


# ReactJS
## useState 
### 语义解析
```tsx
import { useState } from 'react';
```
useState 是 React 内置 Hook，用来在函数组件里声明状态；
useState 返回的是一个元组
```ts
useState<T>(initialValue: T | (() => T)): [T, Dispatch<SetStateAction<T>>]
```
返回值是长度为 2 的数组：
第 0 项：当前状态值；
第 1 项：更新状态的函数。

```ts
const [count, setCount] = useState(0);
```
等价于
```ts
const state = useState(0);
const count = state[0];
const setCount = state[1];
```

### 调用规则
调用规则：不能放在条件/循环里
React 要求 Hook 在组件顶层调用，不能写在 if、循环、嵌套函数里，否则顺序错乱。这是 Hook 的规则。

## 两种 setCount 写法的关键区别
```tsx
setCount(count + 1)     // ① 直接传新值
setCount(c => c - 1)    // ② 传更新函数
```
① setCount(count + 1)：用当前渲染的快照
count 是本次渲染时的值。如果连续调用：

```tsx
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
```
三次都基于同一个 count，最终只 +1，不是 +3。因为 count 在这一轮渲染里是固定快照。

setCount(c => c - 1)：用最新状态
函数式更新，React 调用回调时传入最新的 state：

```tsx
setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1);
```
三次依次基于最新值，最终 +3。