import { Button } from '../components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '../components/ui/card'

function Cart() {
  return (
    <Card className="mx-auto mt-8 max-w-xl">
      <CardHeader>
        <CardTitle>Your Cart</CardTitle>
        <CardDescription>Your cart is empty right now.</CardDescription>
      </CardHeader>
      <div className="px-6 pb-6">
        <Button>Checkout</Button>
      </div>
    </Card>
  )
}

export default Cart
