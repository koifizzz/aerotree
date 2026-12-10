import React from 'react';
import ReactDOM from 'react-dom/client';
import AdminLogin from './admin.jsx';
import Menubody from './Menubody.jsx';
import './admindesign.css';
import './global.css';

// Selects the login or admin app from the current HTML route.
const App = () =>
  window.location.pathname === '/admin-dashboard.html' ? <Menubody /> : <AdminLogin />;

// Mount the selected React app into the root element provided by the HTML page.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
