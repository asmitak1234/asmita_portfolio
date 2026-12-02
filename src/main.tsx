import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App.tsx' // Importing your specific App component
import '../src/styles/index.css' // Ensuring your Tailwind CSS loads

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)