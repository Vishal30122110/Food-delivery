export default function FoodList({ addToCart }) {
  const foods = [
    { id: 1, name: "Pizza", price: 10 },
    { id: 2, name: "Burger", price: 7 },
    { id: 3, name: "Pasta", price: 8 }
  ];

  return (
    <div>
      <h3>Menu</h3>
      {foods.map(food => (
        <div key={food.id}>
          {food.name} - ${food.price}
          <button onClick={() => addToCart(food)}>Add</button>
        </div>
      ))}
    </div>
  );
}
