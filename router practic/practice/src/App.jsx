
import { Outlet } from 'react-router-dom'
import Header from './header'
import Footer from './footer'
import './App.css'

function App() {
  

  return (
    <>
      <Header />
      <Outlet/>
      <Footer/>
    </>
  )
}

export default App
