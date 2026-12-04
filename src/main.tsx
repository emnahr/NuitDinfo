import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { TaraChat } from './components/TaraChat';
const isTara = window.location.pathname === '/tara';
createRoot(document.getElementById('root')!).render(
  isTara
    ? <TaraChat
        onClose={() => window.location.assign('/')}
        onAuthenticated={() => window.location.assign('/?autostart=1')}
      />
    : <App />
);
