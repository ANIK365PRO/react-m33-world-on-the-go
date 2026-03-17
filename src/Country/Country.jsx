import React, { useState } from 'react';
import './Country.css'
import Countries from './../Countries/Countries';

const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    // console.log(country.name.common)

    const [visited, setVisited] = useState(false)
    const handleVisited = () =>{
        setVisited(!visited)
        handleVisitedCountries(country)
    }

    return (
        <div className= {`countryCard ${visited && 'visitedCard'}`}>
            <img src={country.flags.flags.png} alt="" />
            <h3>Name : {country.name.common}</h3>
            <p>Capital : {country.capital.capital}</p>
            <h4>Countries : {country.continents.continents}</h4>
            <p>Area : {country.area.area} {country.area.area > 100000 && ' is Big size!'}</p>
            <p>Population : {country.population.population}</p>

            <button onClick={handleVisited}> {visited? 'Visited' : 'Not Visited'} </button>
            <button onClick={() => handleVisitedFlags(country.flags.flags.png)}>Visited Flag</button>
            
        </div>
    );
};

export default Country;