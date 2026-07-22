import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Dashboard } from './pages/Dashboard'
import Signup from './pages/Signup'
import Signin from './pages/Signin'
import { SharedBrain } from './pages/SharedBrain'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/share/:shareLink' element={<SharedBrain />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
