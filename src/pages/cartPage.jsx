import { useEffect, useState } from "react";
import ShopNavbar from "../components/ShopNavbar";
import { jwtDecode } from "jwt-decode";
import api from "../../api";

function Cart() {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(true);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState();
  const [street, setStreet] = useState("");
  const [landmark, setLandmark] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState();
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess]= useState("");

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

  const addAddress=async () => {
    try{
      const response = await api.post("/address", {
        name,
        mobile,
        street,
        landmark,
        city,
        pincode,
        state,
        country,
      });
      console.log(response.data.Success);
      setError("");
      setSuccess(response.data.Success);
      setShowModal(false)
    }
    catch (err){
      console.log(response.data.Error);
      setError(response.data.Error)
      setSuccess("")
    }
  }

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
   await api.delete(`/cart/${ProductID}`);
    getCart();
  };

  const grandTotal = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <>
      <ShopNavbar />
      <div style={{ padding: "30px 5%", backgroundColor: "#F5F4F0" }}>
        <h2 style={{ color: "#2A2420", marginBottom: "24px", fontSize: "28px", fontWeight: "600" }}>Shopping Cart</h2>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#fff", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
            <thead style={{ backgroundColor: "#ACAB9E" }}>
              <tr>
                {["Product Name", "Price", "Quantity", "Total", "Actions"].map((heading) => (
                  <th
                    key={heading}
                    style={{
                      padding: "16px",
                      textAlign: "left",
                      color: "#2A2420",
                      fontWeight: "600",
                      fontSize: "16px"
                    }}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cart.map((p) => (
                <tr key={p.product_id} style={{ borderBottom: "1px solid #E0DED8" }}>
                  <td style={{ padding: "16px", fontSize: "15px" }}>{p.name}</td>
                  <td style={{ padding: "16px", fontSize: "15px" }}>₹{p.price}</td>
                  <td style={{ padding: "16px", fontSize: "15px" }}>{p.quantity}</td>
                  <td style={{ padding: "16px", fontSize: "15px" }}>₹{p.quantity * p.price}</td>
                  <td style={{ padding: "16px" }}>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {p.quantity > 1 ? (
                        <>
                          <button
                            style={{
                              padding: "6px 12px",
                              backgroundColor: "#896A58",
                              color: "#fff",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                              fontWeight: "500"
                            }}
                            onClick={() => decreaseProductQuantity(p.product_id, p.quantity)}
                          >
                            -
                          </button>
                          <button
                            style={{
                              padding: "6px 12px",
                              backgroundColor: "#567257",
                              color: "#fff",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                              fontWeight: "500"
                            }}
                            onClick={() => addProductQuantity(p.product_id, p.quantity)}
                          >
                            +
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            style={{
                              padding: "6px 12px",
                              backgroundColor: "#2A2420",
                              color: "#fff",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                              fontWeight: "500"
                            }}
                            onClick={() => deleteProductFromCart(p.product_id)}
                          >
                            Delete
                          </button>
                          <button
                            style={{
                              padding: "6px 12px",
                              backgroundColor: "#567257",
                              color: "#fff",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                              fontWeight: "500"
                            }}
                            onClick={() => addProductQuantity(p.product_id, p.quantity)}
                          >
                            +
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
        <button
        onClick={()=> setShowModal(true)}
       style={{
          padding: "6px 12px",
          backgroundColor: "#567257",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "500",
          marginRight:"10px"
        }}>Proceed to buy</button>
        Cart Total: ₹{grandTotal} 
      </div>


     {showModal && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
    }}
  >
    <div
      style={{
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "8px",
        width: "400px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      }}
    >
      <h3 style={{ marginBottom: "16px" }}>Enter Delivery Address</h3>
      <div>
        Name 
        <input type="text" 
        value={name}
        onChange={(e)=>setName(e.target.value)}/>
        Mobile Number 
        <input type="number"
         value={mobile}
        onChange={(e)=>setMobile(Number(e.target.value))}/>
      </div>
      <div style={{ marginBottom: "10px" }}>
        Street <input type="text" 
        value={street}
        onChange={(e)=>setStreet(e.target.value)}/>
      </div>
      <div style={{ marginBottom: "10px" }}>
        Landmark <input type="text" 
        value={landmark}
        onChange={(e)=>setLandmark(e.target.value)}/>
      </div>
      <div style={{ marginBottom: "10px" }}>
        City <input type="text" 
        value={city}
        onChange={(e)=>setCity(e.target.value)}/> 
        Pincode <input type="number"
        value={pincode}
        onChange={(e)=>setPincode(Number(e.target.value))} />
      </div>
      <div style={{ marginBottom: "10px" }}>
        State <input type="text"
        value={state}
        onChange={(e)=>setState(e.target.value)} />
        Country <input type="text" 
        value={country}
        onChange={(e)=>setCountry(e.target.value)}/>
      </div>
      <button
        onClick={() => setShowModal(false)}
        style={{
          marginTop: "12px",
          backgroundColor: "#567257",
          color: "#fff",
          border: "none",
          padding: "8px 16px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Close
      </button>
      <button
        onClick={addAddress}
        style={{
          marginTop: "12px",
          backgroundColor: "#567257",
          color: "#fff",
          border: "none",
          padding: "8px 16px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Add
      </button>
    </div>
  </div>
)}

    </>
  );
}

export default Cart;
