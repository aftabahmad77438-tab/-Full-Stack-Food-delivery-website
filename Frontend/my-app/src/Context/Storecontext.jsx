import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom'

export const StoreContext = createContext(null);
const API = `${import.meta.env.VITE_API_URL}/api`

export const StoreContextProvider = (props) => {
  const navigate = useNavigate()

  const [food_list, setFoodList] = useState([]);
  const [cartitems, setcartitems] = useState({});
  const [token, setToken] = useState(localStorage.getItem("auth-token") || "");

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // menu from backend
  const fetchFoods = async () => {
    const res = await fetch(`${API}/food`);
    setFoodList(await res.json());
  };

  // convert backend cart -> { foodId: quantity }
  const loadCart = async () => {
    const res = await fetch(`${API}/cart`, { headers: authHeaders });
    const data = await res.json();
    const obj = {};
    (data.items || []).forEach((i) => {
      if (i.food) obj[i.food._id] = i.quantity;
    });
    console.log('cart from server:', data)
    setcartitems(obj);
  };

  useEffect(() => {
  fetchFoods()
}, [])

useEffect(() => {
  if (token) loadCart()
}, [token])

  const addtocartitem = async (itemid) => {
      if (!token) {
    alert('YOU NEED TO LOGIN FIRST!')
            navigate('/login')
      
    return
  
      }
    setcartitems((prev) => ({ ...prev, [itemid]: (prev[itemid] || 0) + 1 }));

      await fetch(`${API}/cart`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({ foodId: itemid, quantity: 1 }),
      });
    
  
  };

  const removefromcart = async (itemid) => {
    const newQty = (cartitems[itemid] || 0) - 1;
    setcartitems((prev) => ({ ...prev, [itemid]: Math.max(newQty, 0) }));
    if (!token) return;

    if (newQty < 1) {
      await fetch(`${API}/cart/${itemid}`, { method: "DELETE", headers: authHeaders });
    } else {
      await fetch(`${API}/cart/${itemid}`, {
        method: "PUT",
        headers: authHeaders,
        body: JSON.stringify({ quantity: newQty }),
      });
    }
  };

  const basketcount = () => {
    let total = 0;
    for (const item in cartitems) {
      if (cartitems[item] > 0) total += cartitems[item];
    }
    return total;
  };

  const gettotalamount = () => {
    let totalamount = 0;
    for (const item in cartitems) {
      if (cartitems[item] > 0) {
        const iteminfo = food_list.find((p) => p._id === item);
        if (iteminfo) totalamount += iteminfo.price * cartitems[item];
      }
    }
    return totalamount;
  };

  const contextValue = {
    API,
    token,
    setToken,
    authHeaders,
    food_list,
    cartitems,
    setcartitems,
    addtocartitem,
    removefromcart,
    gettotalamount,
    basketcount,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
