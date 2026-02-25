import React, { useContext, useEffect, useState } from 'react'
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Country_context_provider } from '../ContextApi/Country_Context';
import { Reasion_Context_Provider } from '../ContextApi/Region_context';
const DropDownList = () => {
    const { currentRegion, setCurrentRegion } = useContext(Reasion_Context_Provider)

    return (
        <>
            <FormControl sx={{ m: 0, minWidth: 120 }} size="small">
                <InputLabel id="demo-select-small-label" sx={{ color: "#002C8C" }}>Region</InputLabel>
                <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    label="Region"
                    sx={{ color: "white" }}
                    value={currentRegion}
                    onChange={(e) => setCurrentRegion(e.target.value)}
                >
                    <MenuItem value="all">
                        <em>All</em>
                    </MenuItem>
                    <MenuItem value="Africa">Africa</MenuItem>
                    <MenuItem value="Americas">Americas</MenuItem>
                    <MenuItem value="Asia">Asia</MenuItem>
                    <MenuItem value="Europe">Europe</MenuItem>
                    <MenuItem value="Oceania">Oceania</MenuItem>
                </Select>
            </FormControl>
        </>
    )
}

export default DropDownList
