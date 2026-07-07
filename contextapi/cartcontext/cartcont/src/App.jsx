import './App.css'
import Cart from './cart'
import Item from './items'

function App() {


  return (
    <>
       <div> <h1>Items</h1>
      <Item  name = "macbook" price = {4000}/>
      <Item  name = "pendrive" price = {200}/>
      <Item  name = "Fortuner" price = {10000}/>
      </div>
      <h1>cart</h1>
      <Cart />
    </>
  )
}

export default App
