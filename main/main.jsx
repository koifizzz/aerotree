import React from 'react';
import ReactDOM from 'react-dom/client';
import AdminLogin from './admin.jsx';
import Menubody from './Menubody.jsx';
import './admindesign.css';
import './global.css';

const App = () =>
  window.location.pathname === '/admin-dashboard.html' ? <Menubody /> : <AdminLogin />;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
