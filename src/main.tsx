import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import { ContentProvider } from './context/ContentContext';
import { AuthProvider } from './context/AuthContext';
import { PlayerProvider } from './context/PlayerContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ContentProvider>
      <AuthProvider>
        <PlayerProvider>
          <HashRouter>
            <App />
          </HashRouter>
        </PlayerProvider>
      </AuthProvider>
    </ContentProvider>
  </StrictMode>,
);
