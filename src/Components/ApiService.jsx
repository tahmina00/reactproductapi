import { useEffect, useState } from 'react'
import Container from './Container'

const ApiServices = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://dummyjson.com/posts?limit=12')
      .then((res) => {
        if (!res.ok) throw new Error('Data load hoyni')
        return res.json()
      })
      .then((data) => setServices(data.posts))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-center py-10">Loading...</p>
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>

  return (
    <Container>
      <div className="flex flex-wrap gap-6 py-10">
        {services.map((item) => (
          <div key={item.id} className="w-80 p-4 border border-gray-200 rounded-lg">
            <h3 className="text-lg">{item.title}</h3>
            <p className="mt-2 text-sm line-clamp-3">{item.body}</p>
          </div>
        ))}
      </div>
    </Container>
  )
}

export default ApiServices