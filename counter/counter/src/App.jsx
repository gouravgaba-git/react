import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 let [counter,setcounter]= useState(0);
const add = ()=>{
  // console.log(counter);
  counter = counter + 1;
  setcounter(counter)
}
const remove = ()=> {
  if(counter > 0){
    counter = counter - 1;
    setcounter(counter)
  }
}
  return (
    <>
    <h1>count {counter}</h1>
    <button onClick={add}>add</button>
    <br />
    <button onClick={remove}>remove</button>
    </>
  )
}

export default App
