import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
    <Header />
    <Outlet />
    <Footer />
    </>
  )
}

export default Layout

/// Notes: 
// <Outlet /> => where we use 'outlet' there we can can change the things dynamically. other things are as usall as layout