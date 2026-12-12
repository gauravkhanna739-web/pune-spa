import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {initGoogleTag} from './lib/gtag.ts';

initGoogleTag();

createRoot(document.getElementById('root')!).render(<App />);
