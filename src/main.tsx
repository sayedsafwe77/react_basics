import { createRoot } from 'react-dom/client'
import './index.css'
import Init from './Init.tsx'

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <Init />
  // </StrictMode>,
)
