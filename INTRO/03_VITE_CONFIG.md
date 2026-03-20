# vite.config.ts - Vite 构建配置

## 文件位置
`/vite.config.ts`

## 设计思路

### 插件配置
```typescript
plugins: [react()]
```
使用 `@vitejs/plugin-react` 提供React 支持，包括 Fast Refresh。

### 路径别名
```typescript
resolve: {
  alias: {
    '@': path.resolve(__dirname, './src'),
    '@components': path.resolve(__dirname, './src/components'),
    // ...
  },
}
```
与 `tsconfig.json` 中的路径别名对应，让 Vite 能正确解析这些导入。

### 开发服务器
```typescript
server: {
  port: 3000,      // 开发服务器端口
  host: true,      // 允许局域网访问（方便手机测试移动端）
}
```

`host: true` 很重要，这样可以在手机上通过局域网 IP 访问开发服务器，方便测试移动端适配。

### 构建优化
```typescript
build: {
  outDir: 'dist',
  sourcemap: true,  // 生成 sourcemap 方便调试
  rollupOptions: {
    output: {
      manualChunks: {
        'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
        'react-vendor': ['react', 'react-dom'],
      },
    },
  },
}
```

**代码分割 (Code Splitting)**：
- `three-vendor`: Three.js 相关库单独打包（体积大，但变化少）
- `react-vendor`: React 相关库单独打包

好处：
1. 利用浏览器缓存：第三方库不常变，用户只需下载一次
2. 并行加载：多个小文件可以并行下载
3. 按需加载：配合动态 import 实现路由懒加载

### 依赖预构建
```typescript
optimizeDeps: {
  include: ['three', '@react-three/fiber', '@react-three/drei'],
}
```
告诉 Vite 预先构建这些依赖，加快开发时的启动速度。

## 为什么这样配置？

| 配置 | 理由 |
|------|------|
| `sourcemap: true` | 生产环境调试方便 |
| `manualChunks` | 优化加载性能，利用缓存 |
| `host: true` | 方便移动端真机测试 |
| 路径别名 | 与 TypeScript 配置一致 |

## 构建产物

运行 `npm run build` 后会生成：
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js      # 主入口
│   ├── three-vendor-[hash].js  # Three.js 相关
│   ├── react-vendor-[hash].js  # React 相关
│   └── index-[hash].css     # 样式
```

## 注意事项

1. Windows 下需要用 `path.resolve()` 处理路径
2. `__dirname` 在 ES Module 中需要特殊处理，但 Vite 会自动处理
