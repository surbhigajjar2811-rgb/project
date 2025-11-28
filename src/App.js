import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Class from './Methods/Class'
import Func  from './Methods/Func'
import Home from './Pages/Home'
import About from  './Pages/About'
import Contact from './Pages/Contact'
import FAQ from './Pages/FAQ'
import Feedback from  './Pages/Feedback'
import Service  from './Pages/Service'
import Layout from "./Components/Layout"
const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes> 

      {/* // methods routing */}
      <Route path="/func" element={<Func />} />
      <Route path="/class" element={<Class />} />

      {/* // page routing */}
      <Route path="/" element={<Layout />}>

      <Route index element={<Home/>} />
      <Route path="/about" element={<About/>}/>
      <Route path="/contact"  element={<Contact/>}/>
      <Route path="/faq" element={<FAQ />}/>
      <Route path="/feedback" element={<Feedback/>}/>
      <Route path="/service"  element={<Service/>}/>
      </Route>
    </Routes>
</BrowserRouter>
</>
  )
}

export default App