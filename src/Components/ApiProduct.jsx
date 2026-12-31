import { useEffect, useState } from 'react'
import Container from './Container'
import Card from './Card'

const ApiProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=12')
      .then((res) => {
        if (!res.ok) throw new Error('Data load hoyni')
        return res.json()
      })
      .then((data) => setProducts(data.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-center py-10">Loading...</p>
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>

  return (
    <Container>
      <div className="flex flex-wrap gap-6 py-10">
        {products.map((item) => (
          <Card
            key={item.id}
            img={item.thumbnail}
            title={item.title}
            price={item.price}
          />
        ))}
      </div>
    </Container>
  )
}

export default ApiProducts