import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import SideBar from '../SideBar/SideBar'

export default function MasterLayout({ loginData,logout }) {
  return (
    <>
      <div className="d-flex h-100">
        <div>
          <SideBar logout={logout} />
        </div>
        <div className='w-100 p-3'>
          <Navbar loginData={loginData} />
          <Outlet />
        </div>
      </div>
    </>
  )
}
