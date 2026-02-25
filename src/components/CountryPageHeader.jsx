import React, { useContext, useState } from 'react'
import SearchBar from './SearchBar'
import ButtonCopm from './ButtonCopm'
import DropDownList from './DropDownList'
import { Country_context_provider } from '../ContextApi/Country_Context'

const CountryPageHeader = () => {
    const { order, setOrder } = useContext(Country_context_provider)
    return (
        <>
            <div className='py-4 px-16 flex justify-between items-center max-md:px-6 max-md:flex-col max-lg:px-6 max-md:gap-8'>
                <SearchBar />
                <div className='h-8 flex gap-4 '>
                    <ButtonCopm props={'Asc'} fn={() => setOrder('asc')} />
                    <ButtonCopm props={'Dsc'} fn={() => setOrder('dsc')} />
                    <DropDownList />
                </div>
            </div>
        </>
    )
}

export default CountryPageHeader