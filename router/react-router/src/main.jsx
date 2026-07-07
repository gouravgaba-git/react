import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import About from './about.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home from './home.jsx'
import Contact from './contact.jsx'
import User from './user.jsx'
// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <App />,
//     children: [
//       {
//         path : "",
//         element : <Home />
//       },
//       {
      
//        path : "about",
//        element : <About />
//       },
//       {
      
//        path : "contact",
//        element : <Contact />
//       },
//     ],
//   },
// ])
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element = {<App />}>
      <Route path='' element = {<Home />}></Route>
      <Route path='about' element = {<About />}></Route>
      <Route path='contact' element = {<Contact />}></Route>
      <Route path='/user/:user' element = {<User />}> </Route >
    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
