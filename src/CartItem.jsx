import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice.jsx';
import './CartItem.css';

const formatPrice = (amount) => `$${amount.toFixed(2)}`;

function CartItem({ onContinueShopping }) {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Total for every plant in the cart
  const calculateTotalAmount = () =>
    cart.reduce((total, item) => total + item.cost * item.quantity, 0);

  // Subtotal for a single plant
  const calculateTotalCost = (item) => item.cost * item.quantity;

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    alert('Coming Soon');
  };

  return (
    <main className="cart-container">
      <h1>Shopping Cart</h1>
      <p className="cart-total" aria-live="polite">
        Total Cart Amount: <strong>{formatPrice(calculateTotalAmount())}</strong>
      </p>

      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <ul className="cart-items">
          {cart.map((item) => (
            <li className="cart-item" key={item.name}>
              <img className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h2>{item.name}</h2>
                <p>Unit price: {formatPrice(item.cost)}</p>
                <div className="cart-item-quantity">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => handleDecrement(item)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="cart-item-actions">
                <p>Subtotal: {formatPrice(calculateTotalCost(item))}</p>
                <button
                  type="button"
                  className="cart-item-delete"
                  aria-label={`Delete ${item.name}`}
                  onClick={() => handleRemove(item)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-actions">
        <button
          type="button"
          className="continue-shopping-button"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
        <button type="button" className="checkout-button" onClick={handleCheckout}>
          Checkout
        </button>
      </div>
    </main>
  );
}

export default CartItem;
