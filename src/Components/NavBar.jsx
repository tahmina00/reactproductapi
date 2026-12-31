import React from 'react'
import Container from './Container'
import { Link } from 'react-router'

const NavBar = () => {
  return (
    <nav className='pt-17.5'>
      <Container>
        <div className='flex text-blue-700 justify-between items-center h-14 pb-8'>
          <div>
            <p>LOGO</p>
          </div>
          <div className='flex items-center gap-14.5'>
            <ul className='flex items-center gap-14.5 text-base text-primary'>
             <li><Link to="/">Home</Link></li>
             <li><Link to="/service">Service</Link></li>
             <li><Link to="/product">Product</Link></li>
            </ul>
          </div>
        </div>
      </Container>
    </nav>
  )
}

export default NavBar
