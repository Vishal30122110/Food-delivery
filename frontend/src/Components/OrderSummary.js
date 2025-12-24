export default function OrderSummary({ cart, placeOrder }) {
  const total = cart.reduce((sum, i) => sum + i.price, 0);

  return (
    <div>
      <h3>Order Summary</h3>
      <p>Total: ${total}</p>
      <button onClick={placeOrder} disabled={!cart.length}>
        Place Order
      </button>
    </div>
  );
}
