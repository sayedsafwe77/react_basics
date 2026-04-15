import { createRoot } from 'react-dom/client'
// import './index.css'
import './assets/css/App.css';
import Home from './pages/Home.tsx'

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <Home/>
  // </StrictMode>,
)
