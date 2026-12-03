import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <div className='w-1/4 p-5 flex justify-evenly mx-auto'>
            <Link to={'/'}>Home</Link>
            <Link to={'/about'}>About</Link>
        </div>
    )
}

export default Header