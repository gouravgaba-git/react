import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <div className="header flex justify-center p-3 bg-black">
      {/* <div className="logo">
        <img src="" alt="" />
      </div> */}
      
      <div className="navlinks bg-black block">
        <ul className='flex gap-3.5 text-white w-full'>
          <li>
            <NavLink className={(e) => `${e.isActive?"text-orange-700":"text-gray-700"}`} to="/">Home</NavLink>
          </li>
          <li>
            <NavLink className={(e) => `${e.isActive?"text-orange-700":"text-gray-700"}`}to="/about">About</NavLink>
          </li>
          <li>
            <NavLink className={(e) => `${e.isActive?"text-orange-700":"text-gray-700"}`} to="/contact">Contact</NavLink>
          </li>
        </ul>
        </div>
      </div>
    
  )
}