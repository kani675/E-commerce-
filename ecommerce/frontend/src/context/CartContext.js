import React, { createContext, useContext, useState, useEffect } from 'react';
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ecom_cart')) || []; }
    catch { return []; }
  });

  useEffect(() => { localStorage.setItem('ecom_cart', JSON.stringify(cartItems)); }, [cartItems]);

  const addToCart = (product, qty = 1) => setCartItems(prev => {
    const existing = prev.find(i => i._id === product._id);
    if (existing) return prev.map(i => i._id === product._id ? { ...i, quantity: i.quantity + qty } : i);
    return [...prev, { ...product, quantity: qty }];
  });

  const removeFromCart = (id) => setCartItems(prev => prev.filter(i => i._id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCartItems(prev => prev.map(i => i._id === id ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCartItems([]);

  const totalItems = cartItems.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
