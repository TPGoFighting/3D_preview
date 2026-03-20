# tsconfig.json - TypeScript 配置

## 文件位置
`/tsconfig.json`

## 设计思路

### 编译选项详解

#### 目标和模块
```json
"target": "ES2020"      // 编译目标为 ES2020，支持新特性
"module": "ESNext"      // 使用最新 ES 模块系统
"lib": ["ES2020", "DOM", "DOM.Iterable"]  // 包含的类型库
```

#### React 支持
```json
"jsx": "react-jsx"      // 使用新的 JSX 转换（React 17+）
```
不需要在文件中手动 `import React from 'react'`

#### 模块解析
```json
"moduleResolution": "bundler"  // Vite/webpack 的模块解析策略
"allowImportingTsExtensions": true  // 允许导入 .ts 文件
"isolatedModules": true  // 每个文件作为独立模块
```

#### 路径别名
```json
"paths": {
  "@/*": ["src/*"],
  "@components/*": ["src/components/*"],
  "@core/*": ["src/core/*"],
  "@stores/*": ["src/stores/*"],
  "@hooks/*": ["src/hooks/*"],
  "@utils/*": ["src/utils/*"],
  "@types/*": ["src/types/*"]
}
```

好处：
- 避免相对路径地狱 (`../../../components/Button`)
- 重构时更方便
- 代码更清晰

示例：
```typescript
// 不用别名
import { ModelLoader } from '../../../core/loaders/ModelLoader'

// 使用别名
import { ModelLoader } from '@core/loaders/ModelLoader'
```

#### 严格检查
```json
"strict": true                    // 启用所有严格选项
"noUnusedLocals": true           // 禁止未使用的局部变量
"noUnusedParameters": true       // 禁止未使用的参数
"noFallthroughCasesInSwitch": true  // 检查 switch 穿透
```

## 为什么这样配置？

1. **严格模式**: 减少运行时错误，提高代码质量
2. **ES2020 目标**: 现代浏览器都支持，无需过度转译
3. **路径别名**: 提高开发效率，代码更可读
4. **isolatedModules**: 确保代码可以被 Vite 单独编译每个文件

## 注意事项

- `noEmit: true` 因为 Vite 负责编译输出
- 路径别名需要在 `vite.config.ts` 中同步配置
