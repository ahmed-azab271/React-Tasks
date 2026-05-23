import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { instance as axios } from '../api/axiosInstance'

import ProductCard from '../components/ProductCard'
import { Button } from '../components/ui/button'

const categoryFilters = [
  { label: 'All Products', value: '' },
  { label: 'Show Electronics', value: 'electronics' },
  { label: 'Show Clothing', value: "men's clothing" },
]

function formatCategory(category) {
  if (!category) {
    return 'All Products'
  }

  return category
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function ProductsList() {
  const [data, setData] = useState([])
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || ''
  const searchBy = searchParams.get('search') || ''

  useEffect(() => {
    ;(async () => {
      try {
        setIsLoading(true)
        const res = await axios.get('https://fakestoreapi.com/products')
        setData(res.data)
      } catch (error) {
        setError(error)
      } finally {
        setIsLoading(false)
      }
    })()
  }, [])

  const products = data.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchBy.toLowerCase())
    const matchesCategory = category ? item.category === category : true

    return matchesSearch && matchesCategory
  })

  function handleFilter(categoryValue) {
    const params = Object.fromEntries(searchParams)
    if (categoryValue) {
      params.category = categoryValue
    } else {
      delete params.category
    }
    setSearchParams(params)
  }

  return (
    <>
      <div className="mt-6 flex flex-col gap-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold">
            Currently Browsing: {formatCategory(category)}
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categoryFilters.map((filter) => (
            <Button
              key={filter.label}
              variant={category === filter.value ? 'default' : 'outline'}
              onClick={() => handleFilter(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <div className="relative w-full max-w-md">
          <input
            type="search"
            placeholder="Search..."
            value={searchBy}
            className="h-11 w-full rounded-full border border-gray-300 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-gray-400"
            onChange={(e) => {
              const value = e.target.value
              const params = Object.fromEntries(searchParams)
              if (value) {
                params.search = value
              } else {
                delete params.search
              }
              setSearchParams(params)
            }}
          />
        </div>
      </div>

      {isLoading && (
        <div className="my-8 flex flex-col items-center justify-center gap-3">
          <p className="text-lg font-bold text-purple-600 animate-pulse">
            Loading products...
          </p>
        </div>
      )}

      {error && (
        <p className="my-8 text-center text-sm font-medium text-destructive">
          Could not load products.
        </p>
      )}

      <div className="m-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </>
  )
}

export default ProductsList
