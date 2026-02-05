import React, { useEffect, useState } from 'react';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderStatus from './components/OrderStatus';
import { fetchMenu, createOrder } from './api';

export default function App() {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);

  useEffect(() => {
    fetchMenu().then(setMenu);
  }, []);

  function addToCart(item) {
    setCart((c) => {
      const exists = c.find(i => i.id === item.id);
      if (exists) return c.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...c, { ...item, quantity: 1 }];
    });
  }

  function updateQuantity(id, qty) {
    setCart(c => c.map(i => i.id === id ? { ...i, quantity: qty } : i).filter(i => i.quantity > 0));
  }

  async function placeOrder(customer) {
    const payload = { items: cart.map(({id,name,price,quantity})=>({id,name,price,quantity})), customer };
    const o = await createOrder(payload);
    setCurrentOrder(o);
    setCart([]);
    return o;
  }

  return (
    <div className="container">
      <h1>Food Delivery</h1>
      {!currentOrder ? (
        <>
          <div className="columns">
            <Menu items={menu} onAdd={addToCart} />
            <Cart items={cart} onUpdate={updateQuantity} />
          </div>
          <Checkout cart={cart} onPlaceOrder={placeOrder} />
        </>
      ) : (
        <OrderStatus order={currentOrder} />
      )}
    </div>
  );
}
