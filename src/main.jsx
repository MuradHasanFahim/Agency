import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './pages/home/Home.jsx'
import Pricing from "./pages/home/Pricing.jsx";
import Services from "./pages/home/Services.jsx";
import Blogs from "./pages/home/Blogs.jsx";
import ErrorPage from "./components/ErrorPage.jsx";
import Register from './components/Register.jsx'
import Login from "./components/Login.jsx";



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
     <Route element ={<App/>}>

     <Route path='/' element={<Home/>}/>
     <Route path="pricing" element={<Pricing/>}/>
     <Route path="services" element={<Services/>}/>
     <Route path="blogs" element={<Blogs/>}/>
     <Route path='*' element={<ErrorPage />} />
     
     </Route>
     <Route path='/register' element={<Register />} />
     <Route path='/login' element={<Login />} />
    </Routes>
  </BrowserRouter>
)
