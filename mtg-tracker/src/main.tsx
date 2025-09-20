import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom'
import './index.css'

function Nav() {
  const link = ({ isActive }: { isActive: boolean }) => isActive ? 'active' : undefined
  return (
    <nav style={{display:'flex',gap:12,padding:'10px 14px',borderBottom:'1px solid #ddd'}}>
      <strong>MTG Tracker</strong>
      <NavLink className={link} to="/">Dashboard</NavLink>
      <NavLink className={link} to="/decks">Decks</NavLink>
      <span style={{marginLeft:'auto',opacity:.6,fontSize:12}}>Commander-only</span>
    </nav>
  )
}

function Dashboard() {
  return (
    <div style={{maxWidth:960,margin:'16px auto',padding:'0 16px'}}>
      <h1>Dashboard</h1>
      <p>Welcome to your MTG Tracker 🎉</p>
    </div>
  )
}

function Decks() {
  const decks = [
    { id: 1, name: 'Omnath, Locus of Creation', colors: ['G','U','R','W'] },
    { id: 2, name: 'Gisa, Glorious Resurrector', colors: ['B'] },
  ]
  return (
    <div style={{maxWidth:960,margin:'16px auto',padding:'0 16px'}}>
      <h1>Decks</h1>
      <div style={{display:'grid',gap:12,gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))'}}>
        {decks.map(d => (
          <div key={d.id} style={{border:'1px solid #ccc',borderRadius:8,padding:12,background:'#111'}}>
            <h3>{d.name}</h3>
            <p>Colors: {d.colors.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/decks" element={<Decks/>} />
      </Routes>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App />)
