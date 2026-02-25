import React, { useState } from 'react'
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';


const ButtonCopm = ({ props, fn }) => {

    return (
        <Stack direction="row" spacing={2}>
            <Button variant="outlined"
                onClick={fn}
                sx={{
                    borderColor: {
                        // xs: 'transparent',
                        md: 'white',
                    },
                }}

            >{props}</Button>
        </Stack >
    )
}

export default ButtonCopm