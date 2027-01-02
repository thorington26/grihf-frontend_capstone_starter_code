import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar'; 
import LandingPage from './Components/Landing_Page/LandingPage';
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
        <BrowserRouter>
            <Navbar />
            <Routes>
            {/* Add your page routes here as you build them, for example: */}
            <Route path="/" element={<Landing_Page />} />
            {/* <Route path="/signup" element={<SignUp />} /> */}
            {/* <Route path="/login" element={<Login />} /> */}
            </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App
