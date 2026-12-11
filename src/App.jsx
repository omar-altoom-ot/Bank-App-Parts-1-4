import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { BankProvider } from './context/BankContext.jsx';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import Footer from './components/Footer.jsx';
import AddAccount from './pages/AddAccount.jsx';
import About from './pages/About.jsx';
export default function App() {
  return (
    <BrowserRouter>
      <BankProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-account" element={<AddAccount />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<main className="wrap"><h2>Page not found</h2><Link to="/">Back to Home</Link></main>} />
        </Routes>
        <Footer />
      </BankProvider>
    </BrowserRouter>
  );
}
