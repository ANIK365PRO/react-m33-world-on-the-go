import React, { use, useState } from 'react';
import './Countries.css'
import Country from '../Country/Country';

const Countries = ({countriesPromise}) => {
    const countriesData = use(countriesPromise)
    const {countries} = countriesData
    // console.log(countries)

    const [visitedCountries, setVisitedCountries] = useState([])
    const handleVisitedCountries = (country) => {
        console.log('handle visited countries clicked ', country)

        const newVisitedCountry = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountry)
    }


    const [visitedFlags, setVisitedFlags] = useState([])
    const handleVisitedFlags = (flag) => {
        console.log('handle visited Flags clicked', flag)

        const newVisitedFlags = [...visitedFlags, flag]
        setVisitedFlags(newVisitedFlags)
    }

    return (
        <div className='countries'>
            <section>
            <h3>In the Countries: {countries.length}</h3>
            <h4>Total country visited :  {visitedCountries.length}</h4>
            <ol>
                {
                    visitedCountries.map((country, index) => <li key={index}>{country.name.official}</li>)
                }
            </ol>
            <div className='visited_flag_container'>
                {
                    visitedFlags.map((flag, i)=> <img key={i} src={flag}></img>)
                }
            </div>
            </section>

            <section className='down-section'>
                {
                    countries.map(country => <Country 
                        key={country.cca3.cca3} country={country}
                        handleVisitedCountries={handleVisitedCountries}
                        handleVisitedFlags = {handleVisitedFlags}
                    ></Country>)
                }
               
            </section>
            
        </div>
    );
};

export default Countries;