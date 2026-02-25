import React, { useContext, useEffect, useState } from 'react'
import CountryPageHeader from '../components/CountryPageHeader'
import { Card, Image, Text, Badge, Button, Group } from '@mantine/core';
import { Country_context_provider } from '../ContextApi/Country_Context';
import LoaderComp from '../components/LoaderComp';
import { NavLink } from 'react-router-dom';

const CountryPage = () => {
  const [country, setCountry] = useState([])
  const [loading, setLoading] = useState(true)

  const { countryData, found, order } = useContext(Country_context_provider)
  useEffect(() => {
    if (order == 'asc') {
      const sortedByNameAZ = [...countryData].sort((a, b) =>
        a.name.common.localeCompare(b.name.common)
      );
      return setCountry(sortedByNameAZ)
    }

    if (order == 'F') {
      const sortedByNameZA = [...countryData].sort((a, b) =>
        b.name.common.localeCompare(a.name.common)
      );
      return setCountry(sortedByNameZA)
    }

    setCountry(countryData)
    setLoading(false)
  }, [countryData, found, order])

  return (
    <>
      <CountryPageHeader />
      <div className='py-12 flex flex-wrap  justify-evenly gap-y-4'>
        {found ?
          <div className='py-40'>
            <p>Not Found</p>
          </div>
          : ""}
        {

          loading ?
            <div className='h-[45vh] flex items-center justify-center'>
              <LoaderComp />
            </div> :
            country.map((item, i) => {
              let countryFlag = item.flags.svg;
              let countryName = item.name.common;
              let countryRegion = item.region;
              return (
                <NavLink to={`/countryinfo/${countryName}`} key={i}>
                  <Card key={i} shadow="sm" padding="lg" radius="md" withBorder
                    className='w-92 relative min-h-[420px] max-md:w-[330px]'
                  >
                    <Card.Section>
                      <Image
                        src={countryFlag}
                        height={160}
                        alt="Norway"
                      />
                    </Card.Section>

                    <Group justify="space-between" mt="md" mb="xs">
                      <Text fw={500}>{countryName}</Text>
                      <Badge color="gray">{countryRegion}</Badge>
                    </Group>

                    <Text size="sm" c="dimmed" lineClamp={3}>
                      {item.flags.alt}
                    </Text>

                    <Button color="blue" fullWidth mt="md" radius="md" styles={{
                      label: {
                        color: "white",
                      }
                    }} className=' ' >
                      view full details
                    </Button>
                  </Card>
                </NavLink>
              )
            })
        }

      </div >
    </>
  )
}

export default CountryPage