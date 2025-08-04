import React, { useState, useEffect } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(cartItems);
  }, []);

  // Group products by ID and discount flag
  const groupedCart = cart.reduce((acc, item) => {
    const existing = acc.find(
      (i) => i.id === item.id && i.price === item.price && i.isDiscounted === item.isDiscounted
    );
    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  const updateCartInStorage = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const removeOne = (id, price, isDiscounted) => {
    const updated = [...cart];
    const index = updated.findIndex(
      (item) => item.id === id && item.price === price && item.isDiscounted === isDiscounted
    );
    if (index !== -1) {
      updated.splice(index, 1);
      updateCartInStorage(updated);
    }
  };

  const addOne = (item) => {
    const updated = [...cart, item];
    updateCartInStorage(updated);
  };

  const removeAll = (id, price, isDiscounted) => {
    const updated = cart.filter(
      (item) => !(item.id === id && item.price === price && item.isDiscounted === isDiscounted)
    );
    updateCartInStorage(updated);
  };

  const total = groupedCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart 🛒</h2>

      {groupedCart.length === 0 ? (
        <p>Your cart is empty. 😕</p>
      ) : (
        <>
          {groupedCart.map((item) => (
            <div
              key={`${item.id}-${item.price}-${item.isDiscounted}`}
              style={{
                marginBottom: "15px",
                borderBottom: "1px solid #ccc",
                paddingBottom: "10px",
              }}
            >
              <h4>{item.name}</h4>
              <p>
                {item.isDiscounted ? (
                  <>
                    <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                      ${((item.price / 0.8).toFixed(2))}
                    </span>
                    <span style={{ color: "green" }}>
                      ${item.price.toFixed(2)} × {item.quantity} = ${(
                        item.price * item.quantity
                      ).toFixed(2)}
                    </span>
                  </>
                ) : (
                  <>
                    ${item.price.toFixed(2)} × {item.quantity} = $
                    {(item.price * item.quantity).toFixed(2)}
                  </>
                )}
              </p>

              {/* Quantity Controls */}
              <div style={{ marginBottom: "10px" }}>
                <button onClick={() => removeOne(item.id, item.price, item.isDiscounted)}>➖</button>
                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                <button onClick={() => addOne(item)}>➕</button>
              </div>

              <button onClick={() => removeAll(item.id, item.price, item.isDiscounted)}>❌ Remove All</button>
            </div>
          ))}

          <h3>Total: ${total.toFixed(2)}</h3>

          <a href="/checkout">
            <button style={{ marginTop: "20px" }}>Proceed to Checkout ➡️</button>
          </a>
        </>
      )}
    </div>
  );
};

export default Cart;
