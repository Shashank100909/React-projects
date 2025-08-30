import { useEffect, useState } from "react";
import ShopNavbar from "../components/ShopNavbar";
import api from "../../api";

function Shopping() {
  const [showModal, setShowModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({ name: "", price: 0 });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
   await api.post("/product", product).then((res) => {
      console.log("Response:", res.data);
    });
    setShowModal(false);
    setProduct({ name: "", price: 0 });
    getProducts();
  };

  const addProductToCart = (productId) => {
    const payload = { product_id: productId, quantity: 1 };
    api.post("/cart", payload).then((res) => {
      console.log("Added to cart:", res.data);
    });
  };

  const deleteProduct = async (productId) => {
   await api.delete(`/product/${productId}`);
    getProducts();
  };

  
    const getProducts = async () => {
      try {
        const res = await api.get("/product");
        setProducts(res.data.Products);
      } catch (err) {
        console.log("data not found");
      }
    };
    useEffect(() => {
    getProducts();
  }, []);


  return (
    <>
      <ShopNavbar />

     
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px",
  }}
>
  <h1
    style={{
      fontSize: "28px",
      fontWeight: "700",
      color: "#2A2420",
      margin: 0,
    }}
  >
    Products
  </h1>

  <button
    onClick={() => setShowModal(true)}
    style={{
      backgroundColor: "#896A58", 
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    + Add Product
  </button>
</div>


      
      <div style={{ padding: "20px" }}>
       

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            fontWeight: "bold",
            padding: "12px",
            backgroundColor: "#ACAB9E", 
            borderRadius: "6px",
            color: "#2A2420",
          }}
        >
          <span>Name</span>
          <span>Price</span>
          <span>Actions</span>
        </div>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "10px" }}>
          {products.map((p) => (
            <li
              key={p.id}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                alignItems: "center",
                padding: "14px",
                borderBottom: "1px solid #D9D8D5",
                backgroundColor: "#fff",
                borderRadius: "4px",
                marginBottom: "8px",
              }}
            >
              <span>{p.name}</span>
              <span style={{ fontWeight: "600", color: "#567257" }}>₹{p.price}</span>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => addProductToCart(p.id)}
                  style={{
                    backgroundColor: "#567257",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => console.log("Buy now:", p)}
                  style={{
                    backgroundColor: "#2A2420",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                >
                  Buy Now
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  style={{
                    backgroundColor: "rgba(255, 0, 0, 0.99)",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                >
                  Delete product
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

     
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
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
              borderRadius: "10px",
              padding: "30px",
              width: "400px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
                textAlign: "center",
                color: "#2A2420",
              }}
            >
              Add Product
            </h2>

            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold", color: "#567257" }}>
                Name of product
              </label>
              <input
                type="text"
                value={product.name}
                onChange={handleChange}
                name="name"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #ACAB9E",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold", color: "#567257" }}>
                Price
              </label>
              <input
                type="text"
                value={product.price}
                onChange={handleChange}
                name="price"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #ACAB9E",
                }}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                style={{
                  backgroundColor: "#896A58",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Add
              </button>
             
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Shopping;
