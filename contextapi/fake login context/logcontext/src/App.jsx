
import { useContext, useState } from 'react'
import './App.css'
import { UserContext } from './context/usercontext'
import Profile from './profile'

function App() {
        const userstate = useContext(UserContext)
        const [usernameInput, setUsernameInput] = useState("")

        const handleSubmit = (e) => {
          e.preventDefault()
          userstate.setUser(usernameInput)
          console.log('Submitted username:', usernameInput)
        }

  return (
    
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={usernameInput}
          onChange={(e) => setUsernameInput(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
      <Profile />

    </>
  )
}

export default App
