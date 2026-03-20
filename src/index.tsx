import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ColorModeProvider } from './theme/ColorModeContext';
import 'antd/dist/reset.css';
import './styles/global.css';

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ColorModeProvider>
      <App />
    </ColorModeProvider>
  </React.StrictMode>
);

