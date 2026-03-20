import { MainLayout, Header } from '@/components/layout'

function App() {
  return (
    <div className="w-full h-full flex flex-col bg-dark-950">
      {/* 头部 */}
      <Header />

      {/* 主内容 */}
      <div className="flex-1 overflow-hidden">
        <MainLayout />
      </div>
    </div>
  )
}

export default App
