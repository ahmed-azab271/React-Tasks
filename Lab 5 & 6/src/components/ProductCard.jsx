import { Link } from 'react-router'
import { useDispatch } from 'react-redux'

import { addToCart } from '../store/cartSlice'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card'

function ProductCard({ product }) {
  const dispatch = useDispatch()

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <img
        src={product.image}
        alt={product.title}
        className="aspect-video w-full object-contain p-6"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{product.category}</Badge>
        </CardAction>
        <CardTitle>{product.title}</CardTitle>
        <CardDescription>{product.description}</CardDescription>
      </CardHeader>
      <CardFooter className="flex-col gap-2">
        <Button className={product.price > 100 ? 'w-full' : 'w-full bg-green-500'}>
          Price: ${product.price}
        </Button>
        <Button className="w-full" onClick={() => dispatch(addToCart(product))}>
          Add To Cart
        </Button>
        <Button asChild variant="outline" className="w-full">
          <Link to={`/product/${product.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

export default ProductCard
