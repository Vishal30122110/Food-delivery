import { useState } from "react";
import { api } from "../api";
import FoodList from "../Components/FoodList";
import Cart from "../Components/Cart";
import OrderSummary from "../Components/OrderSummary";  
import StatusBar from "../Components/StatusBar";

export default function OrderPage() {
  const [cart, setCart] = useState([]);
  const [status, setStatus] = useState("");

  const addToCart = item => setCart([...cart, item]);

  const placeOrder = async () => {
    await api.post("/orders", { items: cart });
    setStatus("Order placed successfully!");

    await api.post("/payments", {
      amount: cart.reduce((s, i) => s + i.price, 0)
    });

    setStatus("Payment successful!");
    setCart([]);
  };

  return (
    <div style={{ padding: 20 }}>
      <StatusBar message={status} />
      <FoodList addToCart={addToCart} />
      <Cart cart={cart} />
      <OrderSummary cart={cart} placeOrder={placeOrder} />
    </div>
  );
}
