import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
const [length , setlength] = useState(8);
const [numallowed,setnumallowed] = useState(false);
const [charallowed,setcharallowed] = useState(false);
const [password,setpassword] = useState("");
const passwordref = useRef(null);
const passwordgenerator = useCallback(() =>{
  let pass = ""
   let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numallowed) str += "0123456789"
    if (charallowed) str += "!@#$%^&*-_+=[]{}~`"
    for(let i = 1; i<= length; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setpassword(pass);
}, [length,numallowed,charallowed,setpassword])

useEffect(()=>{
  passwordgenerator();
},[length,numallowed,charallowed,setpassword])

const copypasswordtoclipboard = useCallback(()=>{
  passwordref.current?.select();
  window.navigator.clipboard.writeText(password)
},[setpassword])

  return (
    <>
      <div className='className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500"'>
        <div className="flex shadow rounded-lg overflow-hidden mb-4 gap-2">
        <input className='bg-olive-700 text-white rounded-full max-w-md px-3 py-1'
         type="text" 
        readOnly
        value={password}
        ref={passwordref}
        placeholder='password'/>
        <button className='cursor-pointer text-orange-400  btncpy rounded-full px-3 py-1' onClick={() => {copypasswordtoclipboard()}}>copy password</button>
        </div>

      <div className='text-orange-400 flex gap-2'>
        <input type="range"
        min={6}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e) =>{setlength(e.target.value)}} 
        /> <label> length : {length}</label>
        
        <input type="checkbox" 
        defaultChecked={numallowed}
        onChange={() =>{
          setnumallowed((prev) => !prev)
        }} />
        <label> numbers</label>

        <input type="checkbox" 
        defaultChecked={charallowed}
        onChange={() =>{
          setcharallowed((prev) => !prev)
        }} />
        <label> special chars</label>

      </div>
        </div>

    </>
  )
}

export default App
