import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './temsili';
import WallArtShop from './App';
import AdminPanel from './AdminPanel';

export default function ac(yonetim) {
  const kapat = () => { window.location.href = '/'; };
  ReactDOM.createRoot(document.getElementById('root')).render(
    yonetim ? <AdminPanel onClose={kapat} /> : <WallArtShop />
  );
}
