import React from 'react';
import { NavLink } from 'react-router';
import user from '../assets/user.png'

const Navbar = () => {
    return (
        <div className='w-10/12 mx-auto flex justify-between items-center'>
           <div></div>
           <div className='flex gap-5 text-gray-500'>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
            <NavLink to='/career'>Career</NavLink>
           </div>
           <div className='flex gap-3'>
            <img src={user} alt="" />
            <button className='btn bg-gray-700 text-white'>Login</button>
           </div>
        </div>
    );
};

export default Navbar;