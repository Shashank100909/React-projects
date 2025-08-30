import { useEffect, useState } from "react";
import ShopNavbar from "../components/ShopNavbar";
import { jwtDecode } from "jwt-decode";
import api from "../../api";

function Cart() {
  const [cart, setCart] = useState([]);

  const getCart = async () => {
    try {
      const token = localStorage.getItem("token");
      const decode = jwtDecode(token);
      const userId = decode.user_id;
      const res = await api.get(`/cart/${userId}`);
      setCart(res.data.Products);
    } catch (err) {
      console.log("data not found");
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  const addProductQuantity = async (productId, currentQuantity) => {
    try {
      const newQuantity = currentQuantity + 1;
      const payload = { product_id: productId, quantity: newQuantity };
      await api.post("/cart", payload);
      getCart();
    } catch (err) {
      console.log("Error updating quantity:", err);
    }
  };

  const decreaseProductQuantity = async (productId, currentQuantity) => {
    try {
      const newQuantity = currentQuantity - 1;
      const payload = { product_id: productId, quantity: newQuantity };
      await api.post("/cart", payload);
      getCart();
    } catch (err) {
      console.log("Error updating quantity:", err);
    }
  };

  const deleteProductFromCart = async (ProductID) => {
    api.delete(`/cart/${ProductID}`);
    getCart();
  };

  const grandTotal = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
 
  return (
  <>
    <ShopNavbar />
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "#2A2420", marginBottom: "20px" }}>Shopping Cart</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#ACAB9E" }}>
          <tr>
            <th style={{ padding: "12px", borderBottom: "2px solid #896A58", textAlign: "left", color: "#2A2420" }}>Product Name</th>
            <th style={{ padding: "12px", borderBottom: "2px solid #896A58", textAlign: "left", color: "#2A2420" }}>Price</th>
            <th style={{ padding: "12px", borderBottom: "2px solid #896A58", textAlign: "left", color: "#2A2420" }}>Quantity</th>
            <th style={{ padding: "12px", borderBottom: "2px solid #896A58", textAlign: "left", color: "#2A2420" }}>Total</th>
            <th style={{ padding: "12px", borderBottom: "2px solid #896A58", textAlign: "left", color: "#2A2420" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((p) => (
            <tr key={p.product_id} style={{ borderBottom: "1px solid #D9D8D5" }}>
              <td style={{ padding: "12px" }}>{p.name}</td>
              <td style={{ padding: "12px" }}>₹{p.price}</td>
              <td style={{ padding: "12px" }}>{p.quantity}</td>
              <td style={{ padding: "12px" }}>{p.quantity*p.price}</td>
              <td style={{ padding: "12px" }}>
                {p.quantity > 1 ? (
                  <>
                    <button
                      style={{ marginRight: "6px", padding: "6px 12px", backgroundColor: "#896A58", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                      onClick={() => decreaseProductQuantity(p.product_id, p.quantity)}
                    >
                      -
                    </button>
                    <button
                      style={{ padding: "6px 12px", backgroundColor: "#567257", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                      onClick={() => addProductQuantity(p.product_id, p.quantity)}
                    >
                      +
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      style={{ marginRight: "6px", padding: "6px 12px", backgroundColor: "#2A2420", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                      onClick={() => deleteProductFromCart(p.product_id)}
                    >
                      Delete
                    </button>
                    <button
                      style={{ padding: "6px 12px", backgroundColor: "#567257", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                      onClick={() => addProductQuantity(p.product_id, p.quantity)}
                    >
                      +
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          backgroundColor: "#896A58",
          color: "#fff",
          padding: "16px 24px",
          textAlign: "center",
          fontSize: "18px",
          fontWeight: "bold",
          boxShadow: "0 -2px 8px rgba(0,0,0,0.1)"
        }}
      >
        Cart Total: ₹{grandTotal}
      </div>
    </>
  );
}

export default Cart;
