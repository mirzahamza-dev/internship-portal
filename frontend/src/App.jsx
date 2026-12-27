import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import { Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import How_It_Work from "./pages/How_It_Work";
import Internship from "./pages/Internship";
import Footer from "./components/Footer";
import JobDeatail from "./pages/JobDeatail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast";
import SelectedCategoryPage from "./pages/SelectedCategoryPage";
import ApplicationPage from "./pages/ApplicationPage";
function App() {
  return (

    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/how_it_work" element={<How_It_Work />}/>
        <Route path="/job/:id" element={<JobDeatail/>} />
        <Route path="/internship" element={<Internship />}/>
        <Route path="/category/:name" element={<SelectedCategoryPage />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/applypage/:id" element={<ApplicationPage/>}/>
      </Routes>
      <Footer />
      <Toaster position="bottom-center" />
    </>
  )
}

export default App