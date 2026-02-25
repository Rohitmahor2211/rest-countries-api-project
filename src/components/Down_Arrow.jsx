import React from 'react'
import { ArrowDownToLine } from 'lucide-react'
const Down_Arrow = () => {
    return (
        <>
            <div className='h-16 w-16 rounded-full border border-zinc-700 bg-zinc-800 flex justify-center items-center animate-bounce transition duration-75 ease-in-out
            max-sm:hidden max-md:h-12 max-md:w-12 
            '><ArrowDownToLine /></div>
        </>
    )
}

export default Down_Arrow