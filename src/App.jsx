import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/home'
import Second from './pages/second'
import DateTime from './pages/date'

function App() {
 

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/second' element={<Second/>}/>
          <Route path="/date" element={<DateTime />} />
        </Routes>
      </BrowserRouter>
        
    </>
  )
}

export default App
