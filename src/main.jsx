import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Team from './pages/Team.jsx'
import Contact from './pages/Contact.jsx'
import Book from './pages/Book.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}/>
        <Route path='/Team' element={<Team />}/>
        <Route path='/Contact' element={<Contact />}/>
        <Route path='/Book' element={<Book />}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
