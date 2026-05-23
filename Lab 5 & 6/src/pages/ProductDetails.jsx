import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { instance as axios } from '../api/axiosInstance'

import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/ui/card'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    ; (async () => {
      try {
        setIsLoading(true)
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`)
        setProduct(res.data)
      } catch (error) {
        setError(error)
      } finally {
        setIsLoading(false)
      }
    })()
  }, [id])

  if (isLoading) {
    return (
      <div className="flex h-60 flex-col items-center justify-center gap-4">
        <p className="text-xl font-semibold text-purple-600 animate-pulse">
          Fetching detailed data for Product ID: {id}
        </p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="py-10 text-center">
        <p className="mb-4 font-medium text-destructive">Product not found.</p>
        <Button asChild>
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center">
      <div className="my-6 text-center">
        <h2 className="text-lg font-medium text-muted-foreground">
          Fetching detailed data for Product ID: <span className="font-bold text-foreground">{id}</span>
        </h2>
      </div>

      <Card className="mx-auto w-full max-w-3xl">
        <div className="grid gap-6 p-6 md:grid-cols-[240px_1fr]">
          <img
            src={product.image}
            alt={product.title}
            className="mx-auto aspect-square w-full max-w-60 object-contain"
          />

          <div>
            <CardHeader className="px-0 pt-0">
              <Badge className="w-fit" variant="secondary">
                {product.category}
              </Badge>
              <CardTitle>{product.title}</CardTitle>
              <CardDescription>{product.description}</CardDescription>
            </CardHeader>

            <CardFooter className="flex flex-wrap gap-4 px-0">
              <Button variant="default">Price: ${product.price}</Button>
              <Button asChild variant="outline">
                <Link to="/">Back to Home</Link>
              </Button>
            </CardFooter>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ProductDetails
