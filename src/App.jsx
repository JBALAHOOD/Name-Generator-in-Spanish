import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Generator from './pages/Generator'
import RestaurantNames from './pages/RestaurantNames'
import FashionNames from './pages/FashionNames'
import TechNames from './pages/TechNames'
import ServiceNames from './pages/ServiceNames'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Generator />} />
          <Route path="/generator" element={<Generator />} />
          <Route path="/nombres-restaurantes" element={<RestaurantNames />} />
          <Route path="/nombres-moda" element={<FashionNames />} />
          <Route path="/nombres-tecnologia" element={<TechNames />} />
          <Route path="/nombres-servicios" element={<ServiceNames />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App