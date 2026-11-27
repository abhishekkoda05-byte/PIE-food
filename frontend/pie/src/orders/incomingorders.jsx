import { useState, useEffect } from "react";
import noOrders from "../assets/no_orders.png"
const API = "http://localhost:3000/api";

function Incoming(){
 const [ orders, setorders ] = useState([]);
 const [ loading, setloading ] = useState(false);
 const [ message, setmessage ] = useState("");
 const [ actionLoading, setactionLoading ] = useState(false);
 useEffect(() => {
    async function Harshini(){
        const token = localStorage.getItem("pietoken");
        setloading(true);
        try{
     const response = await fetch(`${API}/incomingorders`, {
         headers : {
            Authorization : `Bearer ${token}`
         }
     });
     const data = await response.json();
     if(!response.ok){
        throw new Error(data.message||"failed to fetch data");
     };
     setorders(data.incomingOrders || []);

        }catch(error){
            console.error(error.message);
            setmessage(error.message)
        }finally{
            setloading(false);
        }
    };
    Harshini();
 }, []);

 async function handleAccept(orderId){
    setactionLoading(true);
   const token = localStorage.getItem("pietoken");
   try{
     const response = await fetch(`${API}/${orderId}/accept`, {
        method : "PATCH",
        headers : {
            Authorization : `Bearer ${token}`
        }
     });
     const data = await response.json();
     if(!response.ok){
        throw new Error(data.message || "failed to fetch data"); 
     };
     setorders((previous) =>
    previous.map((item) => item._id === orderId  ? { ...item, status: "accepted" }
            : item)
    );
     setmessage("Order accepted successfully");
   }catch(error){
    console.error(error.message);
    setmessage(error.message)
   }finally{
    setactionLoading(false);
   }
 };

 async function handleReject(orderId){
    const token = localStorage.getItem("pietoken");
    setactionLoading(true);
    try{
     const response = await fetch(`${API}/${orderId}/reject`,{
        method : "PATCH",
        headers : {
            Authorization : `Bearer ${token}`
        }
     });
     const data = await response.json();
     if(!response.ok){
        throw new Error( data.message || "failed to reject");
     };
     setorders((previous) => previous.filter((item) => item._id !== orderId));
     setmessage("rejected")
    }catch(error){
        console.error(error.message || "server issues");
        setmessage(error.message )
    }finally{
        setactionLoading(false);
    }
 };
 async function handleFunction(orderId, nextStatus){
    setactionLoading(true);
    const token = localStorage.getItem("pietoken");
    try{
     const response = await fetch(`${API}/${orderId}/status`,{
        method : "PATCH",
        headers : {
            "Content-Type" : "application/json",
            Authorization : `Bearer ${token}`
        },
        body : JSON.stringify({status : nextStatus})
     });
     const data = await response.json();
     if(!response.ok){
        throw new Error(data.message || "failed to fetch status");
     };
     setorders((previous) => previous.map((item) => item._id === orderId ? {...item, status: nextStatus} : item ));
     setmessage(`status updated ${nextStatus}`);
    }catch(error){
        console.error(error.message || "server issues");
        setmessage(error.message);
    }finally{
        setactionLoading(false);
    }
 }
 
return (
    <>
    <p>incoming requests</p>
       {loading && <p>loading orders...</p>}
       {message && <p>{message}</p>}
       {orders.length === 0 && !loading && (
         <div>
            <img src={noOrders} alt="no orders yet" width= "150"/>
          <h3>No incoming orders yet</h3>
          <p>When customers order your food, their orders will appear here.</p>
         </div>
       )};
       {orders.map((item) => (
        <div key={item._id}>
        <img src={item.food.images[0].imageUrl} alt={item.food.title} width="150"/>
        <p>{item.food.title}</p>
         <p>Customer: {item.customer.name}</p>
        <p>Email: {item.customer.email}</p>

        <p>Quantity: {item.quantity}</p>
        <p>Total: ₹{item.totalPrice}</p>

        <p>Order type: {item.deliveryType}</p>

        {item.deliveryType === "delivery" && (
            <p>Address: {item.deliveryAddress}</p>
        )}
         <p>Status: {item.status}</p>

        {item.status === "pending" && (
            <>
             <button onClick={() => handleAccept(item._id)} disabled={actionLoading}>Accept</button>
            <button onClick={() => handleReject(item._id)} disabled={actionLoading}>Reject</button>
            </>
        )}
        {item.status === "accepted" && (
            <button onClick={() => handleFunction(item._id, "preparing")} disabled={actionLoading}>Start preparing</button>
        )};
            
        {item.status === "preparing" && (
            <button
                onClick={() => handleFunction(item._id, "ready")}
                disabled={actionLoading}
            >
                Mark Ready
            </button>
        )}
        {item.status === "ready" && (
            <button
                onClick={() => handleFunction(item._id, "delivered")}
                disabled={actionLoading}
            >
                Mark Delivered
            </button>
        )}
        </div>
       ))}
    </>
)
}

export default Incoming;