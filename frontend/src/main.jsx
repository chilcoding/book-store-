import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom"
import Navbar from './components/Home/Navbar.jsx'
import SearchProvider from './context/SearchProvider.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <SearchProvider>
      <header className='mb-20'>
        <Navbar />
      </header>
      <App />
    </SearchProvider>
  </BrowserRouter>,
)
