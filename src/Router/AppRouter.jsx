import React from 'react'
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router'
import Home from '../pages/Home'
import Navbar from '../Components/Navbar'
import About from '../pages/About'
import Apply from '../pages/Apply'

let router = createBrowserRouter([
    {
        path: "/", element: <Navbar />, children: [
            { index: true, element: <Home /> },
            { path: "/about", element: <About /> },
            { path: "/apply", element: <Apply /> },

            { path: "*", element: <Home /> }
        ]
    }
])

function AppRouter() {
    return (
        <div style={{ fontFamily: "Prompt" }}>
            <RouterProvider router={router} />
        </div>
    )
}

export default AppRouter
