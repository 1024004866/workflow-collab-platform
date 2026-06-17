import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'antd/dist/reset.css'
import App from './App.tsx'
import { fetchTodos } from './store/todoSlice'
import { store } from './store'

// 初始化时加载Redux数据
store.dispatch(fetchTodos())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
