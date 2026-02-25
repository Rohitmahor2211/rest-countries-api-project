import React, { useContext, useEffect, useState } from 'react'
import { Country_context_provider } from '../ContextApi/Country_Context'
import { NavLink, useParams } from 'react-router-dom'
import { ArrowBigLeftDash } from 'lucide-react'


const CountryInformationPage = () => {

    const [back, setBack] = useState(false)
    const { countryData } = useContext(Country_context_provider)
    const { id } = useParams()

    const country = countryData.find((item) => {
        return item.name.common == id
    })




    if (!country) {
        return (
            <div className="container mx-auto p-4 md:p-8 text-white">
                <p>Loading country information...</p>
                <NavLink to="/" className="text-blue-400 hover:underline">Go back to home</NavLink>
            </div>
        )
    }

    return (
        <>
            <div className="container mx-auto p-4 md:p-8">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    {/* Left side: Flag */}
                    <div className="w-full md:w-1/2">
                        <img
                            src={country.flags.svg || country.flags.png}
                            alt={`Flag of ${country.name.common}`}
                            className="w-full h-auto object-cover rounded-lg shadow-lg"
                        />
                    </div>

                    {/* Right side: Country Info */}
                    <div className="w-full md:w-1/2 space-y-4  min-h-[70vh] relative px-4">
                        <h1 className="text-3xl font-bold text-white">{country.name.common}</h1>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <span className="font-semibold text-gray-200">Official Name:</span>
                                <span className="ml-2 text-gray-400">{country.name.official}</span>
                            </div>

                            <div>
                                <span className="font-semibold  text-gray-200">Capital:</span>
                                <span className="ml-2 text-gray-400">
                                    {country.capital ? country.capital[0] : 'N/A'}
                                </span>
                            </div>


                            <div>
                                <span className="font-semibold  text-gray-200">Region:</span>
                                <span className="ml-2 text-gray-400">{country.region}</span>
                            </div>

                            <div>
                                <span className="font-semibold  text-gray-200">Subregion:</span>
                                <span className="ml-2 text-gray-400">{country.subregion || 'N/A'}</span>
                            </div>

                            <div>
                                <span className="font-semibold  text-gray-200">Population:</span>
                                <span className="ml-2 text-gray-400">
                                    {country.population.toLocaleString()}
                                </span>
                            </div>
                        </div>
                        <NavLink
                            to="/country"
                            className='px-4 py-2 bg-blue-600 rounded-sm border-2 border-transparent absolute bottom-2 right-4  hover:border-2 hover:border-white'

                        >
                            <div className='flex gap-2'
                                onMouseEnter={() => setBack(true)}
                                onMouseLeave={() => setBack(false)}
                            >
                                <ArrowBigLeftDash
                                    className={`${back ? "text-red-900" : "text-white"}`}
                                />
                                <p className="text-white">Back</p>
                            </div>
                        </NavLink>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CountryInformationPage