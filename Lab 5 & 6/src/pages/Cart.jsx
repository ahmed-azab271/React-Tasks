import { useDispatch, useSelector } from 'react-redux'

import { removeFromCart } from '../store/cartSlice'
import { Button } from '../components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '../components/ui/card'

function Cart() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.cartItems)

  return (
    <Card className="mx-auto mt-8 max-w-xl">
      <CardHeader>
        <CardTitle>Your Cart</CardTitle>
        <CardDescription>
          {cartItems.length === 0 ? 'Your cart is empty right now.' : 'Products in your cart.'}
        </CardDescription>
      </CardHeader>
      <div className="px-6 pb-6">
        {cartItems.map((product, index) => (
          <div key={`${product.id}-${index}`} className="mb-4 flex items-center justify-between gap-4 border-b pb-4">
            <div>
              <h2 className="font-semibold">{product.title}</h2>
              <p className="text-sm text-muted-foreground">${product.price}</p>
            </div>
            <Button variant="outline" onClick={() => dispatch(removeFromCart(product.id))}>
              Remove
            </Button>
          </div>
        ))}
        <Button>Checkout</Button>
      </div>
    </Card>
  )
}

export default Cart
