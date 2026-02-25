import React, { useContext } from 'react'
import { Reasion_Context_Provider } from '../ContextApi/Region_context'
import { Contact, House, Info, MapPinHouse, MapPinned, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
    const { show, setShow } = useContext(Reasion_Context_Provider)
    return (
        <div className={`h-screen w-60 bg-zinc-900 fixed top-0  right-0 ease-in-out z-10    duration-200   ${show ? 'transform translate-x-0 ' : 'transform translate-x-full '}`}>
            <div className='flex py-4 px-4 justify-between items-center border-b-2 border-b-zinc-700'>
                <MapPinned />
                <X onClick={() => { setShow(false) }} />
            </div>

            <div className='flex flex-col px-2 py-10 gap-2'>
                <NavLink to='/'
                    className={`w-full px-2 py-2 flex gap-4 items-center rounded-md hover:bg-zinc-800`}><House size={20} />Home</NavLink>
                <NavLink to='/about'
                    className={`w-full px-2 py-2 flex gap-4 items-center rounded-md hover:bg-zinc-800`}><Info size={20} />About</NavLink>
                <NavLink to='/country'
                    className={`w-full px-2 py-2 flex gap-4 items-center rounded-md hover:bg-zinc-800`}><MapPinHouse size={20} />Country</NavLink>
                <NavLink to='/contact'
                    className={`w-full px-2 py-2 flex gap-4 rounded-md items-center hover:bg-zinc-800`}><Contact size={20} />Contact</NavLink>
            </div>
        </div>
    )
}

export default Sidebar