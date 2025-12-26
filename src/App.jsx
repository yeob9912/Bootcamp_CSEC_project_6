import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Dynamic from './components/Dynamic';
import DataForm from './components/DataForm';
import './index.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">🌐 MVC App</div>
        <div className="nav-links">
          <Link to="/" className="nav-link">🏠 Home</Link>
          <Link to="/about" className="nav-link">📖 About</Link>
          <Link to="/contact" className="nav-link">📞 Contact</Link>
          <Link to="/dynamic" className="nav-link">🔄 Dynamic</Link>
          <Link to="/data" className="nav-link">📤 Data Form</Link>
        </div>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dynamic" element={<Dynamic />} />
          <Route path="/data" element={<DataForm />} /> 
        </Routes>
      </main>
    </div>
  );
}

export default App;