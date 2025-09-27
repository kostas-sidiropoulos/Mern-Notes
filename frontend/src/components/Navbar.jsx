import React from 'react'
import { Link } from 'react-router'
import './navbar.css'

const Navbar = () => {
  return (
    <header>
        <div>
             <div className='container'>
                <div className='logo'> 
                  <h1>Notes</h1>  
                </div>
                <div>
                    <Link to={"/create"} className='create-btn'>
                        <span>New Note</span>
                    </Link>
                </div>
             </div>
        </div>
    </header>
  )
}

export default Navbar
