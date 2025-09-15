import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css'
import Card from './components/card'
import Register from "./pages/Register";
import Login from "./pages/Login";

function App() {
  

  return (
    <Router>
      <div className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-4xl font-bold mb-10 text-center text-blue-600">
          Airbnb Clone
        </h1>

        <nav className="flex justify-center gap-6 mb-10">
          <Link to="/" className="text-blue-600 font-semibold hover:underline">Home</Link>
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">Login</Link>
          <Link to="/register" className="text-blue-600 font-semibold hover:underline">Register</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <div className="flex justify-center">
                <Card
                  img="https://picsum.photos/400/250?random=1"
                  title="Cozy Apartment in Delhi"
                  price={1500}
                  location="Delhi, India"
                />
              </div>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
