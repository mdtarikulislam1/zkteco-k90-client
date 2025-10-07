import React from 'react'
import { Link, Outlet } from 'react-router'
import Navbar from '../ShareComponent/Navber'

export default function MasterLayout() {
  return (
    <div className="grid lg:grid-cols-[270px_1fr] min-h-screen">
        <Navbar/>
        <Outlet/>
    </div>
  )
}
