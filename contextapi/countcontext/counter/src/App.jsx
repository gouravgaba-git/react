import { useContext, useState } from 'react'
import './App.css'
import Counter from './counter'
import { countercont } from './countercontext/countcont'

function App() {

const counterstate = useContext(countercont)
  return (
    <>
      <h1>count : {counterstate.count} </h1>
      <Counter />
      <Counter />
      <Counter />
      <Counter />
    </>
  )
}

export default App
