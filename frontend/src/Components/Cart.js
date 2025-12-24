export default function Cart({ cart }) {
  return (
    <div>
      <h3>Cart</h3>
      {cart.length === 0 && <p>No items</p>}
      {cart.map((item, i) => (
        <p key={i}>{item.name} - ${item.price}</p>
      ))}
    </div>
  );
}
