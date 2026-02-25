import React from 'react'
import { Button, Container, Image, SimpleGrid, Text, Title } from '@mantine/core';
import { Group } from 'lucide-react';
import { NavLink } from 'react-router-dom';
// import classes from './NotFoundImage.module.css';

const Contact = () => {
    return (
        <>
            <Container className='h-[72vh] flex flex-col justify-center items-center gap-10' >
                <div >404</div>
                <Title >You have found a secret place.</Title>
                <Text c="dimmed" size="lg" ta="center" >
                    Unfortunately, this is only a 404 page. You may have mistyped the address, or the page has
                    been moved to another URL.
                </Text>
                <Button variant="subtle" size="md">
                    <NavLink to='/'>
                        Take me back to home page
                    </NavLink>
                </Button>
            </Container>
        </>
    )
}

export default Contact