import React from 'react'
import { Outlet } from "react-router"
import TopNavbar from './TopNavbar'

function Navbar() {
    return (
        <div>
            <TopNavbar />
            {/* เนื้อหา */}
            <Outlet />
        </div>
    )
}

export default Navbar
