import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

try {
  const worker = new Worker(new URL('./workers/sqlite.sw.ts', import.meta.url), { type: 'module' })
  worker.onmessage = (e) => {
    const responce = e.data as string
    console.log(responce)
  }
  worker.postMessage('Hello from main thread!!')
} catch (e) {
  console.error(e)
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
