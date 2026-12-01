import React from 'react';
import Marquee from 'react-fast-marquee';

const Lates = () => {
    return (
        <div className='flex bg-base-200 gap-3 p-2 w-10/12 mx-auto my-3'>
           <p className='bg-red-500 px-3 py-1 text-white'>Lates</p>
           <Marquee pauseOnHover speed={50} className='flex gap-10'>
           <p className='py-1 font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam sint excepturi quo?</p>
           <p className='py-1 font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam sint excepturi quo?</p>
           <p className='py-1 font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam sint excepturi ?</p>
           </Marquee>
        </div>
    );
};

export default Lates;