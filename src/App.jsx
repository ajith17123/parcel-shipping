import './App.css';
import { useState } from 'react';
import { useEffect } from 'react';
import React from 'react';
import { BrowserRouter, Routes, Route, HashRouter } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Nav from './components/Nav';
import Footer from './components/Footer';
import About from './components/About';
import Home from './components/Home';
import Login from './components/Login';
import Product from './components/Product';
import Cart from './components/Cart';

function App () {
  useEffect(()=> {
    AOS.init ({
      duration: 1000,
      once: false,
    })
  } , [] )
  return (

<HashRouter>
  <Nav />
  <Routes>
    <Route path='/' element={< Home />} />
    <Route path='/login' element={< Login />} />
    <Route path='/product' element={< Product />} />
    <Route path='/about' element={< About />} />
    <Route path='/cart' element={< Cart />} />
  </Routes>
  <Footer />
</HashRouter>

  )
}
export default App;