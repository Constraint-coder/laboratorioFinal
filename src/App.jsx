import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import BodyComponents from './components/Body/BodyComponents'
import FooterComponent from './components/Footer/FooterComponent'
import HeaderComponent from './components/Header/HeaderComponent'

import "./style/index.css"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
<>
<BodyComponents/>
</>
  )
}

export default App
