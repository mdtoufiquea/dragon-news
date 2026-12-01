import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import Lates from '../components/Lates';
import Navbar from '../components/Navbar';
import LeftAside from '../HomeLayout/LeftAside';
import RigthAside from '../HomeLayout/RigthAside';

const Home = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <section><Lates></Lates></section>
                <section><Navbar></Navbar></section>
            </header>
            <main className=' grid grid-cols-12 w-10/12 mx-auto gap-2 mt-5'>
                <aside className='col-span-3'>
                    <LeftAside></LeftAside>
                </aside>
                <section className='maim col-span-6'>
                    <Outlet></Outlet>
                </section>
                <aside  className='col-span-3'>
                    <RigthAside></RigthAside>
                </aside>
            </main>
        </div>
    );
};

export default Home;