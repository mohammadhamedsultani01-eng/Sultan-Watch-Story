import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './Portfolio/Portfolio';
//show for code tailwind
import './index.css'

//show bootstap and code watch story
// import './App.css'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);