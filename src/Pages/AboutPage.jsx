import React, { useContext, useEffect, useState } from 'react'
import { Country_context_provider } from '../ContextApi/Country_Context'

const AboutPage = () => {
    const { countryData } = useContext(Country_context_provider)
    const [displayData, setDisplayData] = useState([])

    useEffect(() => {
        if (countryData && countryData.length > 0) {
            // Take the first 8 countries for the "Interesting Facts" section
            setDisplayData(countryData.slice(0, 8))
        }
    }, [countryData])

    return (
        <section className='bg-zinc-900 py-2 pb-10 px-8 max-md:py-4 max-lg:pt-8 max-xl:pt-8'>
            <div className='max-w-7xl mx-auto'>
                <h2 className='text-4xl font-bold text-white text-center mb-12'>
                    Interesting Facts we're proud of
                </h2>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 '>
                    {displayData.length > 0 ? (
                        displayData.map((country, index) => (
                            <div key={index} className='bg-zinc-800 border border-zinc-700 rounded-2xl p-8 hover:transform hover:-translate-y-2 transition-all duration-300 shadow-xl'>
                                <h3 className='text-2xl font-bold text-blue-400 mb-4 truncate' title={country.name.common}>
                                    {country.name.common}
                                </h3>
                                <div className='space-y-2 text-zinc-300'>
                                    <p><span className='font-semibold text-white'>Capital:</span> {country.capital?.[0] || 'N/A'}</p>
                                    <p><span className='font-semibold text-white'>Population:</span> {country.population?.toLocaleString() || 'N/A'}</p>
                                    <p className='text-sm italic leading-relaxed pt-2 border-t border-zinc-700 mt-2'>
                                        <span className='font-semibold text-white not-italic'>Fact:</span> Located in the {country.region} region, specifically in {country.subregion || country.region}.
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className='col-span-full text-center py-20'>
                            <p className='text-zinc-500 text-xl animate-pulse'>Loading fascinating facts...</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default AboutPage