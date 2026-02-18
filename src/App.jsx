import React from "react";
import { Outlet } from 'react-router'

import './App.css'
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {


  return (
    <>
      <Navbar/>
      <main className="min-h-screen">
      <Outlet/>
      </main>
      <Footer/>
      
      <h1>murad hasan fahim</h1>
    </>
  )
}

export default App
