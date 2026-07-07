import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './index.css'

function App() {
  const [color, setcolor] = useState("olive")

  return (
    <>
      <div className='w-full h-screen' style={{ backgroundColor: color }} >
        <div className='fixed bottom-12  flex justify-center inset-x-0'>
          <div className='flex flex-wrap justify-center px-3 py-2 gap-3 bg-white rounded-full'>
            <button onClick={ () => setcolor("red")} className='rounded-full px-3 py-1  text-white' style={{ backgroundColor: "red" }}>
              red
            </button>
            <button onClick={ () => setcolor("green")} className='rounded-full px-3 py-1  text-white' style={{ backgroundColor: "green" }}>
              green
            </button>
            <button onClick={ () => setcolor("blue")} className='rounded-full px-3 py-1  text-white' style={{ backgroundColor: "blue" }}>
              blue
            </button>
            <button onClick={ () => setcolor("orange")} className='rounded-full px-3 py-1  text-white' style={{ backgroundColor: "orange" }}>
              orange
            </button>
            <button onClick={ () => setcolor("violet")} className='rounded-full px-3 py-1  text-white' style={{ backgroundColor: "violet" }}>
              violet
            </button>
            <button onClick={ () => setcolor("aqua")} className='rounded-full px-3 py-1  text-white' style={{ backgroundColor: "aqua" }}>
              aqua
            </button>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
