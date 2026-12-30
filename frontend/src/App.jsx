import React, { useState } from 'react';
import { Routes, Route, NavLink, Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Search, ArrowRight, CheckCircle2, ShieldCheck, Menu, X } from 'lucide-react';
import Register from './pages/Register';
import Track from './pages/Track';
import Admin from './pages/Admin';

function Home() {
  return <main>
    <section className="hero wrap">
      <div className="hero-copy"><span className="eyebrow">YOUR CAREER STARTS HERE</span>
        <h1>Turn your skills into <em>real experience.</em></h1>
        <p className="lead">Apply for an internship, track your application, and take the next step in your career.</p>
        <div className="actions"><Link className="btn primary" to="/register">Apply for internship <ArrowRight size={17}/></Link><Link className="btn secondary" to="/track">Track application</Link></div>
        <div className="trust"><span><CheckCircle2 size={16}/> Simple registration</span><span><ShieldCheck size={16}/> Application tracking</span></div>
      </div>
      <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-card"><div className="card-top"><span className="dot"></span><span className="dot"></span><span className="dot"></span><small>APPLICATION STATUS</small></div><div className="progress-icon"><GraduationCap size={38}/></div><h3>Your next chapter</h3><p>Build. Learn. Grow.</p><div className="mini-progress"><span></span></div><small className="status-label">Ready to get started</small></div><div className="float-tag">✦ Learn by doing</div></div>
    </section>
    <section className="wrap domains"><div className="section-head"><span className="eyebrow">EXPLORE YOUR PATH</span><h2>Choose a domain that moves you forward.</h2></div><div className="domain-grid">
      {[['01','Full Stack','Build modern web applications from front to back.','⌘'],['02','Data Analytics','Turn data into meaningful insights and decisions.','◫'],['03','AI/ML','Explore intelligent systems and machine learning.','✳']].map(d=><article className="domain-card" key={d[1]}><div className="domain-symbol">{d[3]}</div><span className="domain-number">{d[0]}</span><h3>{d[1]}</h3><p>{d[2]}</p></article>)}
    </div></section>
    <section className="bottom-cta wrap"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Make your next move count.</h2></div><Link className="btn primary" to="/register">Start your application <ArrowRight size={17}/></Link></section>
  </main>;
}

export default function App() {
 const [open,setOpen]=useState(false);
 return <><header className="header"><div className="nav wrap"><Link to="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark"><GraduationCap size={21}/></span>intern<span>track.</span></Link><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button><nav className={open?'nav-links open':'nav-links'}><NavLink to="/register" onClick={()=>setOpen(false)}>Register</NavLink><NavLink to="/track" onClick={()=>setOpen(false)}>Track application</NavLink><NavLink className="admin-link" to="/admin" onClick={()=>setOpen(false)}><LayoutDashboard size={15}/> Admin</NavLink></nav></div></header>
 <Routes><Route path="/" element={<Home/>}/><Route path="/register" element={<Register/>}/><Route path="/track" element={<Track/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Home/>}/></Routes>
 <footer><div className="wrap footer-inner"><Link to="/" className="brand"><span className="brand-mark"><GraduationCap size={18}/></span>intern<span>track.</span></Link><p>Learn today. Build tomorrow.</p><small>© {new Date().getFullYear()} InternTrack · FS-02 Internship Portal</small></div></footer></>;
}
