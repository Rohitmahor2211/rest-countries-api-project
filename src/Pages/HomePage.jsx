import React from 'react'
import { ArrowRight } from 'lucide-react'
import AboutPage from './AboutPage'
import Down_Arrow from '../components/Down_Arrow'
import { NavLink } from 'react-router-dom'
const HomePage = () => {
    return (
        <>
            <div className='h-auto flex flex-col items-center py-16 
            max-sm:py-6 max-lg:py-6 max-xl:py-0'>
                <div className='flex 
                 max-md:flex-col-reverse
                 '>
                    <div className='w-[50%] px-20 py-20  flex flex-col 
                    max-md:w-full max-md:px-6 max-md:py-4 max-md:h-auto
                    max-lg:py-4 max-lg:px-6  max-xl:px-6 max-xl:py-10
                    ' >
                        <h1 className='text-5xl py-8 font-bold max-lg:text-4xl '>Explore the World, One Country at a Time.</h1>
                        <p className='text-lg py-4'>Discover the history, culture, and beauty of every nation. Sort, search, and filter through countries to find the details you need.</p>
                        <NavLink to='/country' className='w-fit text-lg py-4 px-10 rounded-lg flex items-center gap-4 border mt-4 max-lg:px-4 max-lg:py-2'>Start Exploring <ArrowRight size={24} /></NavLink>
                    </div>
                    <div className='w-[50%] h-full py-20  
                    max-md:w-full max-md:flex max-md:justify-center max-md:py-0 
                    '>
                        <img src="https://reactjsproj.netlify.app/images/world.png" alt=""
                            className='w-[90%]  max-lg:w-full max-xl:w-full'
                        />
                    </div>
                </div>
                <Down_Arrow />
            </div>
            <AboutPage />
        </>
    )
}

export default HomePage