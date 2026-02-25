
import axios from 'axios'
import React, { createContext, useContext, useEffect, useState } from 'react'
import { Reasion_Context_Provider } from './Region_context'

export const Country_context_provider = createContext()

const Country_Context = ({ children }) => {
    const [countryData, setCountryData] = useState([])
    const { currentRegion } = useContext(Reasion_Context_Provider)
    const [searchCont, setSearchCont] = useState('')
    const [found, setFound] = useState(false)

    const [order, setOrder] = useState('')

    useEffect(() => {
        const dataFetching = async () => {
            try {
                let url = '';
                if (currentRegion === 'all' && searchCont === '') {
                    url = 'https://restcountries.com/v3.1/all?fields=name,capital,currencies,region,subregion,population,flags';
                } else if (searchCont !== '') {
                    url = `https://restcountries.com/v3.1/name/${searchCont}?fields=name,capital,currencies,region,subregion,population,flags`;
                } else {
                    url = `https://restcountries.com/v3.1/region/${currentRegion}?fields=name,capital,currencies,region,subregion,population,flags`;
                }

                const response = await axios.get(url);
                if (response.status === 200) {
                    setCountryData(response.data);
                    setFound(false)
                } else {
                    setCountryData([]);
                    setFound(true)
                }
            } catch (error) {
                console.error("Error fetching country data:", error);
                setCountryData([]);
                setFound(true)
            }
        };

        dataFetching();
    }, [currentRegion, searchCont]);

    return (
        <Country_context_provider.Provider value={{ countryData, setSearchCont, searchCont, found, order, setOrder }}>
            {children}
        </Country_context_provider.Provider>
    )
}

export default Country_Context