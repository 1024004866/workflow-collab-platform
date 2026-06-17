import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Tabs } from 'antd';
import TodoList from './pages/TodoList';
import FormPage from './pages/FormPage';
import DashboardPage from './pages/BlankPage';
import { TodoProvider } from './store/TodoContext';
import { Provider } from 'react-redux';
import { store } from './store';
import './App.css';

// 导航组件，使用Ant Design的Tabs
const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const items = [
    {
      key: '/',
      label: '审批任务',
    },
    {
      key: '/form',
      label: '流程配置',
    },
    {
      key: '/blank',
      label: '数据看板',
    },
  ];

  return (
    <Tabs 
      activeKey={location.pathname} 
      items={items}
      onChange={(key) => {
        // 使用React Router的navigate方法进行无刷新导航
        navigate(key as string);
      }}
      style={{ marginBottom: 20 }}
    />
  );
};

// 主应用内容
const AppContent = () => {
  return (
    <div className="container">
      <Navigation />
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="/blank" element={<DashboardPage seconds={100}/>} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Provider store={store}>
        <TodoProvider>
          <div className="App">
            <AppContent />
          </div>
        </TodoProvider>
      </Provider>
    </Router>
  );
}

export default App;
