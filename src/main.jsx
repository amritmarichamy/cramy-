import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'

// window.storage polyfill for compatibility with original code
if (!window.storage) {
    window.storage = {
        get: async (key) => {
            const val = localStorage.getItem(key);
            return val ? { value: val } : null;
        },
        set: async (key, value) => {
            localStorage.setItem(key, value);
        },
        remove: async (key) => {
            localStorage.removeItem(key);
        }
    };
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)
