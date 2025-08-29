import { useEffect, useState } from "react";
import ShopNavbar from "../components/ShopNavbar";
import {jwtDecode} from "jwt-decode";
import api from "../../api";

function Cart(){

  const [cart , setCart] = useState([])
  useEffect(() => {
    const getCart = async () => {
      try {
        const token = localStorage.getItem("token")
        const decode = jwtDecode(token)
        console.log(decode)
        const userId = decode.user_id;
        const res = await api.get(`/cart/${userId}`);
        setCart(res.data.Products);
      } catch(err) {
        console.log("data not found")
      }
    };
    getCart();
  }, []);
  return(
    <>
    <ShopNavbar />
    <div>Cart details</div>
    <ul>
        {cart.map((p) => (
          <li>{p.name}-{p.price}-{p.quantity}</li>
        ))}
    </ul>
    </>
  )
}

export default Cart;