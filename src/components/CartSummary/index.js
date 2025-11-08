// Write your code here
import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const L = cartList.length
      const priceList = cartList.map(item => item.price * item.quantity)
      const totalPrice = priceList.reduce((acc, cur) => acc + cur, 0)
      console.log(cartList)
      return (
        <div className="cartSummary-main-box">
          <div>
            <h1 className="checkout-heading">Order Total: Rs {totalPrice}/-</h1>
            <p className="checkout-paragraph">{L} Items in cart</p>
          </div>
          <button
            style={{marginTop: '0px', top: 0}}
            className="removeAll-button"
            type="button"
          >
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)
export default CartSummary
