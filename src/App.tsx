import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FloatingNav } from './components/layout/FloatingNav';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
export function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <FloatingNav />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>);

}