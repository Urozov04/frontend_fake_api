import React from 'react'
import logo from "../../assets/student-logo-vector.jpg"
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <div className="container flex items-center justify-between">
      <div>
        <img src={logo} className="w-[100px]" alt="" />
      </div>
      <div>
        <NavLink to="/" style={({ isActive }) => ({ color: isActive ? "red" : "blue", fontWeight: isActive ? "" : "normal", })}> Home </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "text-red-500" : "text-blue-500" }> About </NavLink>
      </div>
    </div>
  );
}

export default React.memo(Header);