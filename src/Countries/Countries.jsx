import React, { use } from 'react';

const Countries = ({countriesPromise}) => {
    const countriesData = use(countriesPromise)
    console.log(countriesData)

    return (
        <div>
            Countries:
            
        </div>
    );
};

export default Countries;