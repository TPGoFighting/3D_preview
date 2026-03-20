# React 基础教程

本教程面向初学者，帮助你快速掌握 React 核心概念。

## 目录

1. [React 简介](#1-react-简介)
2. [JSX 语法](#2-jsx-语法)
3. [组件基础](#3-组件基础)
4. [Props 属性](#4-props-属性)
5. [State 状态](#5-state-状态)
6. [事件处理](#6-事件处理)
7. [条件渲染](#7-条件渲染)
8. [列表渲染](#8-列表渲染)
9. [Hooks 入门](#9-hooks-入门)
10. [组件通信](#10-组件通信)

---

## 1. React 简介

React 是一个用于构建用户界面的 JavaScript 库，由 Facebook 开发维护。

**核心特点：**
- 声明式编程：描述 UI 应该是什么样子，React 负责更新
- 组件化：将 UI 拆分为独立、可复用的组件
- 虚拟 DOM：高效更新页面，性能优异

---

## 2. JSX 语法

JSX 是 JavaScript 的语法扩展，让你在 JS 中编写类 HTML 代码。

```jsx
// 基本用法
const element = <h1>Hello, World!</h1>

// 在 JSX 中使用 JavaScript 表达式
const name = 'React'
const element = <h1>Hello, {name}!</h1>

// JSX 属性
const element = <img src="image.jpg" alt="图片" />

// 使用变量作为属性值
const imageUrl = "https://example.com/image.jpg"
const element = <img src={imageUrl} alt="图片" />

// JSX 必须有一个根元素
const element = (
  <div>
    <h1>标题</h1>
    <p>段落</p>
  </div>
)

// 或者使用 Fragment（空标签）
const element = (
  <>
    <h1>标题</h1>
    <p>段落</p>
  </>
)
```

---

## 3. 组件基础

组件是 React 的核心概念，分为函数组件和类组件。

### 函数组件（推荐）

```jsx
// 简单的函数组件
function Welcome() {
  return <h1>Hello, World!</h1>
}

// 箭头函数写法
const Welcome = () => {
  return <h1>Hello, World!</h1>
}

// 简写形式（单行可省略 return 和大括号）
const Welcome = () => <h1>Hello, World!</h1>
```

### 使用组件

```jsx
function App() {
  return (
    <div>
      <Welcome />
      <Welcome />
    </div>
  )
}
```

---

## 4. Props 属性

Props 用于向组件传递数据，类似于函数参数。

```jsx
// 定义接收 props 的组件
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>
}

// 解构写法（推荐）
function Greeting({ name, age }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Age: {age}</p>
    </div>
  )
}

// 使用组件
function App() {
  return (
    <div>
      <Greeting name="Alice" age={25} />
      <Greeting name="Bob" age={30} />
    </div>
  )
}

// 默认值
function Greeting({ name = 'Guest' }) {
  return <h1>Hello, {name}!</h1>
}
```

---

## 5. State 状态

State 是组件内部的数据，改变时会触发组件重新渲染。

```jsx
import { useState } from 'react'

function Counter() {
  // useState 返回 [当前值, 更新函数]
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(count + 1)
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
    </div>
  )
}

// 更新状态的正确方式
function Example() {
  const [items, setItems] = useState([])

  const addItem = () => {
    // ❌ 错误：直接修改状态
    // items.push('new item')

    // ✅ 正确：创建新数组
    setItems([...items, 'new item'])
  }

  return <button onClick={addItem}>Add Item</button>
}
```

---

## 6. 事件处理

```jsx
function Button() {
  // 事件处理函数
  const handleClick = (event) => {
    console.log('Button clicked!', event.target)
  }

  // 传递参数
  const handleClickWithParam = (id) => {
    console.log('ID:', id)
  }

  return (
    <div>
      {/* 直接调用 */}
      <button onClick={handleClick}>Click Me</button>

      {/* 箭头函数传递参数 */}
      <button onClick={() => handleClickWithParam(123)}>
        Click with Param
      </button>

      {/* 同时获取事件和参数 */}
      <button onClick={(e) => {
        e.preventDefault()
        handleClickWithParam(123)
      }}>
        Submit
      </button>
    </div>
  )
}
```

---

## 7. 条件渲染

```jsx
function Greeting({ isLoggedIn }) {
  // 方式 1：if 语句
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>
  }
  return <h1>Please sign in.</h1>
}

function Status({ isLoading, hasError }) {
  return (
    <div>
      {/* 方式 2：三元运算符 */}
      {isLoading ? <p>Loading...</p> : <p>Content loaded</p>}

      {/* 方式 3：逻辑与运算符 (&&) */}
      {hasError && <p>Error occurred!</p>}

      {/* 实际应用 */}
      {isLoading ? (
        <Spinner />
      ) : hasError ? (
        <ErrorMessage />
      ) : (
        <Content />
      )}
    </div>
  )
}
```

---

## 8. 列表渲染

```jsx
function ProductList() {
  const products = [
    { id: 1, name: 'Apple', price: 1.5 },
    { id: 2, name: 'Banana', price: 0.8 },
    { id: 3, name: 'Orange', price: 1.2 },
  ]

  return (
    <ul>
      {/* 使用 map 渲染列表，必须提供 key */}
      {products.map((product) => (
        <li key={product.id}>
          {product.name} - ${product.price}
        </li>
      ))}
    </ul>
  )
}

// 列表与条件渲染结合
function UserList({ users }) {
  if (users.length === 0) {
    return <p>No users found</p>
  }

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  )
}
```

---

## 9. Hooks 入门

Hooks 是 React 16.8 引入的新特性，让函数组件拥有状态和生命周期。

### useState - 状态管理

```jsx
import { useState } from 'react'

function Example() {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState({ name: '', age: 0 })

  // 更新对象状态
  const updateName = (newName) => {
    setUser({ ...user, name: newName })
  }

  return <div>{count}</div>
}
```

### useEffect - 副作用处理

```jsx
import { useState, useEffect } from 'react'

function DataFetcher() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  // 组件挂载时执行
  useEffect(() => {
    fetchData()
  }, []) // 空数组 = 只执行一次

  // 当某个值变化时执行
  useEffect(() => {
    console.log('count changed')
  }, [count]) // 依赖数组

  // 清理函数
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('tick')
    }, 1000)

    return () => {
      clearInterval(timer) // 组件卸载时清理
    }
  }, [])

  return <div>{loading ? 'Loading...' : data}</div>
}
```

### useRef - 引用 DOM 元素

```jsx
import { useRef, useEffect } from 'react'

function InputFocus() {
  const inputRef = useRef(null)

  useEffect(() => {
    // 组件挂载后聚焦输入框
    inputRef.current.focus()
  }, [])

  return <input ref={inputRef} type="text" />
}
```

### useMemo - 计算缓存

```jsx
import { useState, useMemo } from 'react'

function ExpensiveCalculation({ numbers }) {
  // 只在 numbers 变化时重新计算
  const sum = useMemo(() => {
    console.log('Calculating...')
    return numbers.reduce((a, b) => a + b, 0)
  }, [numbers])

  return <div>Sum: {sum}</div>
}
```

### useCallback - 函数缓存

```jsx
import { useState, useCallback } from 'react'

function Parent() {
  const [count, setCount] = useState(0)

  // 缓存函数，避免子组件不必要的重渲染
  const handleClick = useCallback(() => {
    console.log('clicked')
  }, [])

  return <Child onClick={handleClick} />
}
```

---

## 10. 组件通信

### 父传子 (Props)

```jsx
function Parent() {
  const message = "Hello from parent"

  return <Child message={message} />
}

function Child({ message }) {
  return <p>{message}</p>
}
```

### 子传父 (回调函数)

```jsx
function Parent() {
  const [data, setData] = useState('')

  const handleDataFromChild = (childData) => {
    setData(childData)
  }

  return (
    <div>
      <p>Data from child: {data}</p>
      <Child onSendData={handleDataFromChild} />
    </div>
  )
}

function Child({ onSendData }) {
  return (
    <button onClick={() => onSendData('Hello from child')}>
      Send to Parent
    </button>
  )
}
```

### 兄弟组件通信 (状态提升)

```jsx
function Parent() {
  const [sharedData, setSharedData] = useState('')

  return (
    <div>
      <SiblingA onDataChange={setSharedData} />
      <SiblingB data={sharedData} />
    </div>
  )
}

function SiblingA({ onDataChange }) {
  return (
    <button onClick={() => onDataChange('Shared Data')}>
      Update Data
    </button>
  )
}

function SiblingB({ data }) {
  return <p>Received: {data}</p>
}
```

---

## 本项目中的 React 应用示例

本项目使用 React + TypeScript 构建 3D 模型编辑器，以下是关键概念的应用：

```tsx
// 组件定义
export function Model({ modelData }: ModelProps) {
  // useState 管理组件状态
  const [loadedModel, setLoadedModel] = useState<THREE.Object3D | null>(null)
  const [loading, setLoading] = useState(false)

  // useEffect 处理副作用（模型加载）
  useEffect(() => {
    if (!modelUrl) return

    const loader = getLoader(modelFormat)
    loader.load(modelUrl, (result) => {
      setLoadedModel(result.scene)
    })
  }, [modelUrl, modelFormat])

  // 条件渲染
  return (
    <group visible={modelData.visible}>
      {loadedModel && <primitive object={loadedModel} />}
      {loading && <LoadingSpinner />}
    </group>
  )
}
```

---

## 学习资源推荐

- [React 官方文档](https://react.dev/) - 最权威的学习资料
- [React 中文文档](https://zh-hans.react.dev/) - 中文翻译版
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/) - TS 最佳实践
