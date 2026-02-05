import React, { useState } from 'react';

export default function Checkout({ cart = [], onPlaceOrder }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState(null);

  const disabled = cart.length === 0 || !name || !address || !phone;

  async function submit(e) {
    e.preventDefault();
    setStatus('Placing order...');
    try {
      const order = await onPlaceOrder({ name, address, phone });
      setStatus(`Order placed: ${order.id}`);
    } catch (err) {
      setStatus('Failed to place order');
    }
  }

  return (
    <form className="checkout" onSubmit={submit}>
      <h2>Checkout</h2>
      <div>
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div>
        <label>Address</label>
        <input value={address} onChange={e => setAddress(e.target.value)} />
      </div>
      <div>
        <label>Phone</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} />
      </div>
      <button type="submit" disabled={disabled}>Place Order</button>
      {status && <div className="status">{status}</div>}
    </form>
  );
}
