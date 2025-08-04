import React, { useEffect, useState } from "react";
import axiosInstance from "../Services/axiosInstance"; // ✅ Use instance with token
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setCart(storedCart);
    setUser(storedUser);
  }, []);

  const groupedCart = cart.reduce((acc, item) => {
    const found = acc.find(
      (i) => i.id === item.id && i.price === item.price && i.isDiscounted === item.isDiscounted
    );
    if (found) {
      found.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  const total = groupedCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    // === VALIDATION ===
    if (!name || !address || !phone || !cardNumber || !cardExpiry || !cvv) {
      toast.error("❌ All fields are required.", { position: "top-center" });
      return;
    }

    if (!/^\d{10,15}$/.test(phone)) {
      toast.error("❌ Phone number must be 10 to 15 digits.", { position: "top-center" });
      return;
    }

    if (!/^\d{16}$/.test(cardNumber)) {
      toast.error("❌ Card number must be 16 digits.", { position: "top-center" });
      return;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
      toast.error("❌ Expiry must be in MM/YY format.", { position: "top-center" });
      return;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
      toast.error("❌ CVV must be 3 or 4 digits.", { position: "top-center" });
      return;
    }

    if (!user || !user.email) {
      toast.error("⚠️ Please log in before placing an order.", {
        position: "top-center",
      });
      return;
    }

    const productNames = groupedCart.map((item) => `${item.name} x${item.quantity}`);

    const orderPayload = {
      name,
      address,
      phoneNumber: phone,
      cardNumber,
      cardExpiry,
      cvv,
      total,
      productNames,
      email: user.email,
    };

    try {
      await axiosInstance.post("/orders", orderPayload); // ✅ JWT protected
      toast.success("✅ Order placed successfully!", { position: "top-center" });

      // ✅ Reset fields
      localStorage.removeItem("cart");
      setCart([]);
      setName("");
      setAddress("");
      setPhone("");
      setCardNumber("");
      setCardExpiry("");
      setCvv("");
    } catch (error) {
      console.error("Order error:", error);
      toast.error("❌ Failed to place order. Please try again.", {
        position: "top-center",
      });
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🧾 Checkout</h2>

      {groupedCart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <Input label="Name" value={name} setValue={setName} />
          <Input label="Phone Number" value={phone} setValue={setPhone} type="tel" maxLength={15} />
          <Textarea label="Shipping Address" value={address} setValue={setAddress} />

          <h4 style={{ marginTop: "30px" }}>💳 Payment Details:</h4>
          <Input label="Card Number" value={cardNumber} setValue={setCardNumber} maxLength={16} />
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <Input label="Expiry (MM/YY)" value={cardExpiry} setValue={setCardExpiry} maxLength={5} />
            <Input label="CVV" value={cvv} setValue={setCvv} type="password" maxLength={4} />
          </div>

          <h4 style={{ marginTop: "30px" }}>🛍 Order Summary:</h4>
          <ul style={{ paddingLeft: "18px", lineHeight: "1.7" }}>
            {groupedCart.map((item, index) => (
              <li key={index}>
                {item.name} × {item.quantity} ={" "}
                {item.isDiscounted ? (
                  <>
                    <span style={{ textDecoration: "line-through", color: "gray", marginRight: "6px" }}>
                      ${(item.price / 0.8).toFixed(2)}
                    </span>
                    <span style={{ color: "green" }}>
                      ${(item.price * item.quantity).toFixed(2)} (20% OFF)
                    </span>
                  </>
                ) : (
                  `$${(item.price * item.quantity).toFixed(2)}`
                )}
              </li>
            ))}
          </ul>

          <h3 style={{ marginTop: "15px" }}>Total: ${total.toFixed(2)}</h3>

          <button onClick={handlePlaceOrder} style={buttonStyle}>🛒 Place Order</button>
        </>
      )}
    </div>
  );
};

const Input = ({ label, value, setValue, type = "text", maxLength }) => (
  <div style={{ marginBottom: "15px" }}>
    <label><strong>{label}:</strong></label>
    <input
      type={type}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={label}
      style={inputStyle}
      maxLength={maxLength}
    />
  </div>
);

const Textarea = ({ label, value, setValue }) => (
  <div style={{ marginBottom: "15px" }}>
    <label><strong>{label}:</strong></label>
    <textarea
      value={value}
      onChange={(e) => setValue(e.target.value)}
      rows={4}
      placeholder={label}
      style={inputStyle}
    />
  </div>
);

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  marginTop: "5px",
};

const buttonStyle = {
  marginTop: "20px",
  padding: "12px 20px",
  width: "100%",
  backgroundColor: "#28a745",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  fontSize: "16px",
  cursor: "pointer",
};

export default Checkout;
