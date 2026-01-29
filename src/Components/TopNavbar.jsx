import React from 'react'
import { NavLink } from 'react-router'

function TopNavbar() {

    return (
        <div className="navbar bg-base-100 shadow-sm">
            {/* ด้านซ้าย */}
            <div className="navbar-start">
                <div className="dropdown">
                    {/* กรณีที่จอเล็กลงจะเปลี่ยนรูปที่เกิดให้เป็น อันเล็กลง */}
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {/* ข้อมูลกรณีที่มันเล็กลง */}
                        <li><NavLink to="/Home" className={({ isActive }) => isActive ? "text-pink-500 font-bold" : ""}>หน้าหลัก</NavLink></li>
                        <li><NavLink to="/About" className={({ isActive }) => isActive ? "text-pink-500 font-bold" : ""}>ข้อมูลตัวแทน</NavLink></li>
                        <li><NavLink to="/Apply" className={({ isActive }) => isActive ? "text-pink-500 font-bold" : ""}>ขั้นตอนการสมัคร</NavLink></li>
                    </ul>
                </div>
                <NavLink className="btn btn-ghost " to="/Home">
                    <img src="public/Logo/logo.jpg" alt="MTL" className="h-8 mr-2" />
                </NavLink>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li ><NavLink className={({ isActive }) => isActive ? "text-pink-500 font-bold" : ""} to="/Home" >หน้าหลัก</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "text-pink-500 font-bold" : ""} to="/About" >เกี่ยวกับตัวแทน</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "text-pink-500 font-bold" : ""} to="/Apply" >ขั้นตอนการสมัคร</NavLink></li>
                </ul>
            </div>
            <div className="navbar-end">
                <NavLink className="btn" >ติดต่อตัวแทน</NavLink>
            </div>
        </div>

    )
}

export default TopNavbar
