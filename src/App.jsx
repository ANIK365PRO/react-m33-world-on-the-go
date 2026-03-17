
import { Suspense } from 'react'
import './App.css'
import Countries from './Countries/Countries'

const fetchCountries = async() =>{
   const res = await fetch('https://openapi.programming-hero.com/api/all')
   return res.json()
}

function App() {
  
  const countriesPromise = fetchCountries()


  return (
    <>
      <section >
        <h3 >React-M33 world on the go</h3>

        <Suspense fallback={<h2>Loading on the go...</h2>}>
          <Countries countriesPromise={countriesPromise}></Countries>
        </Suspense>
       
      </section>

    </>
  )
}

export default App
