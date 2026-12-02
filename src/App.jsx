import './App.css'
import Header from './Header';
import { Route, Routes } from 'react-router-dom'
import Products from './Products.jsx';
import Support from './Support';
import Signup from './Signup.jsx';
import Home from './Home.jsx';
import Pricing from './Pricing.jsx';
import About from './About.jsx';

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/pricing' element={<Pricing />} />
        <Route path='/support' element={<Support />} />
        <Route path='/register' element={<Signup />} />
        <Route path='/about' element={<About />} />
      </Routes>
    </>
  )
}

export default App