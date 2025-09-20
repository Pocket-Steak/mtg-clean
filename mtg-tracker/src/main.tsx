import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom'
import './index.css'

function Nav() {
  const link = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'active' : undefined
  return (
    <nav style={{display:'flex',gap:12,padding:'10px 14px',borderBottom:'1px solid #ddd'}}>
      <strong>MTG Tracker</strong>
      <NavLink className={link} to="/">Dashboard</NavLink>
      {/* we’ll add more links later */}
      <span style={{marginLeft:'auto',opacity:.6,fontSize:12}}>Commander-only</span>
    </nav>
  )
}

function Dashboard() {
  return (
    <div style={{maxWidth:960,margin:'16px auto',padding:'0 16px'}}>
      <h1>Dashboard</h1>
      <p>If you can read this, the clean project works 🎉</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App />)
