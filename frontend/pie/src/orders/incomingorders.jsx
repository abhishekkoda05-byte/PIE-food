import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"
import noOrders from "../assets/no_orders.png"
import "../assets/css/IncomingOrders.css"
import APi from "../api";
const API = `${APi}/api`;

function Incoming(){
    const navigate = useNavigate();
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
    <button className="incoming-back-button" onClick={() => navigate(-1)}>Back</button>
    <p className="incoming-page-subtitle">incoming requests</p>
       {loading && <p className="incoming-loading">loading orders...</p>}
       {message && <p className="incoming-message">{message}</p>}
       {orders.length === 0 && !loading && (
        
         <div className="incoming-empty-state">
              
            <img className="incoming-empty-image" src={noOrders} alt="no orders yet" width= "150"/>
          <h3 className="incoming-empty-title">No incoming orders yet</h3>
          <p className="incoming-empty-text">When customers order your food, their orders will appear here.</p>
         </div>
       )};
       {orders.map((item) => (
        <div className="incoming-order-card" key={item._id}>
        <img className="incoming-food-image" src={item.food?.images?.[0]?.imageUrl} alt={item.food?.title} width="150"/>
        <p className="incoming-food-title">{item.food?.title}</p>
         <p className="incoming-detail incoming-customer">Customer: {item.customer?.name}</p>
        <p className="incoming-detail incoming-email">Email: {item.customer?.email}</p>

        <p className="incoming-detail incoming-quantity">Quantity: {item.quantity}</p>
        <p className="incoming-detail incoming-total">Total: ₹{item.totalPrice}</p>

        <p className="incoming-detail incoming-order-type">Order type: {item.deliveryType}</p>

        {item.deliveryType === "delivery" && (
            <p className="incoming-detail incoming-address">Address: {item.deliveryAddress}</p>
        )}
         <p className={`incoming-order-status incoming-status-${item.status}`}>Status: {item.status}</p>

        {item.status === "pending" && (
            <>
             <button className="incoming-action-button incoming-accept-button" onClick={() => handleAccept(item._id)} disabled={actionLoading}>Accept</button>
            <button className="incoming-action-button incoming-reject-button" onClick={() => handleReject(item._id)} disabled={actionLoading}>Reject</button>
            </>
        )}
        {item.status === "accepted" && (
            <button className="incoming-action-button incoming-status-button" onClick={() => handleFunction(item._id, "preparing")} disabled={actionLoading}>Start preparing</button>
        )};
            
        {item.status === "preparing" && (
            <button
                className="incoming-action-button incoming-status-button"
                onClick={() => handleFunction(item._id, "ready")}
                disabled={actionLoading}
            >
                Mark Ready
            </button>
        )}
        {item.status === "ready" && (
            <button
                className="incoming-action-button incoming-status-button"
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