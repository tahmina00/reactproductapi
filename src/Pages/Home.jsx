import React from 'react'
import Service from '../Pages/Service'
import Product from '../Pages/Product'
import ApiProducts from '../Components/ApiProduct'

const Home = () => {
  return (
    <div>
        <ApiProducts/>
      <Service />
      <Product />
    </div>
  )
}

export default Home