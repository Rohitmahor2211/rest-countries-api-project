import React, { createContext, useState } from 'react'

export const Reasion_Context_Provider = createContext()

const Region_context = ({ children }) => {
    const [currentRegion, setCurrentRegion] = useState('all')
    const [show, setShow] = useState(false)
    return (
        <>
            <Reasion_Context_Provider.Provider value={{ currentRegion, setCurrentRegion, show, setShow }}>
                {children}
            </Reasion_Context_Provider.Provider>
        </>
    )
}

export default Region_context