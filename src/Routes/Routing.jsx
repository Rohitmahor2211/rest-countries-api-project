import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../Pages/HomePage'
import Main from '../components/Main'
import AboutPage from '../Pages/AboutPage'
import CountryPage from '../Pages/CountryPage'
import Contact from '../Pages/Contact'
import CountryInformationPage from '../Pages/CountryInformationPage'


const Routing = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<Main />}>
                    <Route path='/' element={<HomePage />} />
                    <Route path='/about' element={<AboutPage />} />
                    <Route path='/country' element={<CountryPage />} />
                    <Route path='/countryinfo/:id' element={<CountryInformationPage />} />
                    <Route path='/contact' element={<Contact />} />
                </Route>
            </Routes >
        </>
    )
}

export default Routing