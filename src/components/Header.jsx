import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';
const Header = () => {
    return (
        <div>
           <img className='mx-auto mt-10' src={logo} alt="" />
           <p className='text-center text-xl text-gray-500 my-3'>Journalism Without Fear or Favour</p>
           <p className='text-center text-gray-500 font-semibold'>{format(new Date(), "EEEE , MMMM dd ,yyyy")}</p>
        </div>
    );
};

export default Header;