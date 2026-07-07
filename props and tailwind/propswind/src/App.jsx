import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import  Card from './card.jsx'

function App() {
  

  return (
   <>
      <Card username={"Gourav"} sentence={"he will earn his one crore before the age 21"}/>
      <Card username={"gaba"} sentence={"he will earn his one crore before the age 21"}/>
      <Card username={"genesis"} sentence={"he will earn his one crore before the age 21"}/>
   </>
  )
}

export default App
