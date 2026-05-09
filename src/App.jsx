import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import MainRoutes from './routes'
import { BrowserRouter as Router } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <Router>
      <Toaster />
      <MainRoutes />
    </Router>
  )
}
export default App
