import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

console.log('Starting app...')

try {
  console.log('Importing App...')
  const AppModule = require('./App')
  console.log('App imported:', AppModule)
  const App = AppModule.default
  console.log('App component:', App)

  const rootElement = document.getElementById('root')
  console.log('Root element:', rootElement)

  if (rootElement) {
    console.log('Rendering App...')
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
    console.log('App rendered successfully!')
  } else {
    console.error('Root element not found!')
  }
} catch (error) {
  console.error('Error loading app:', error)
}