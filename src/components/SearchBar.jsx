import React, { useContext, useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Country_context_provider } from '../ContextApi/Country_Context';
const SearchBar = () => {
    const { setSearchCont } = useContext(Country_context_provider)
    const [query, setQuery] = useState('')
    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchCont(query)
        }, 100)
        return () => clearTimeout(timer)
    }, [query])

    return (
        <>
            <Box
                component="form"
                sx={{
                    '& > :not(style)': { m: 1, width: '35ch' },
                }}
                noValidate
                autoComplete="off"
            >
                <TextField id="outlined-basic" label="Search Country" variant="outlined"
                    sx={{
                        // color: "white",
                        width: "30ch",
                        "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                                borderColor: "white",
                            },
                            "&:hover fieldset": {
                                borderColor: "white",
                            },
                            "&.Mui-focused fieldset": {
                                borderColor: "white",
                            },
                        },
                        "& label": {
                            color: "white",
                        },
                        "& label.Mui-focused": {
                            color: "white",
                        },

                        "& .MuiOutlinedInput-input": {
                            color: "white",
                        },
                    }}
                    value={query}
                    onChange={(e) => { setQuery(e.target.value) }}
                />
            </Box>
        </>
    )
}

export default SearchBar