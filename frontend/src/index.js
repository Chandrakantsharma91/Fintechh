import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter , Routes , Route} from 'react-router-dom';
import './index.css';
import HomePage from './landing_pages/home/HomePages';
import SignUp from './landing_pages/signup/SignUp';
import AboutPage from './landing_pages/about/AboutPage';
import ProductsPage from './landing_pages/product/ProductsPage';
import PricingPage from './landing_pages/pricing/PricingPage';
import SupportPage from './landing_pages/support/SupportPage';
import Navbar from './landing_pages/Navbar';
import Footer from './landing_pages/Footer';
import NotFound from './landing_pages/NotFound';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path='/' element={<HomePage/>} />
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/about' element={<AboutPage/>}/> 
      <Route path='/products' element={<ProductsPage/>}/>
      <Route path='/pricing' element={<PricingPage/>}/>
      <Route path='/support' element={<SupportPage/>}/>
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    <Footer/>
  </BrowserRouter>
);


