import { Menu, } from 'lucide-react'
import React, { useContext, } from 'react'
import { NavLink } from 'react-router-dom'
import Sidebar from './Sidebar'
import { Reasion_Context_Provider } from '../ContextApi/Region_context'
const Navbar = () => {
    const { setShow } = useContext(Reasion_Context_Provider)
    return (
        <>
            <nav className='w-full flex justify-between items-center py-4 px-8 bg-zinc-850 border-b border-b-zinc-700 relative max-sm:px-2 max-md:px-2 max-lg:px-4
            '>
                <h1 className='pl-20 text-3xl max-sm:pl-4 max-md:pl-2 max-lg:pl-4 max-xl:pl-4'>WorldAtlas</h1>
                <div className='w-96 flex justify-between text-lg max-sm:hidden max-md:hidden
                max-lg:w-80
                '>
                    <NavLink to='/'>Home</NavLink>
                    <NavLink to='/about'>About</NavLink>
                    <NavLink to='/country'>Country</NavLink>
                    <NavLink to='/contact'>Contact</NavLink>
                </div>
                <div className='px-4 hidden max-md:block'
                    onClick={() => { setShow(true) }}
                ><Menu /></div>
                <Sidebar />
            </nav>
        </>
    )
}

export default Navbar