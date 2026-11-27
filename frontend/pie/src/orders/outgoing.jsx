import { useState, useEffect } from "react";
import noOrders from "../assets/no_orders.png"
const API = "http://localhost:3000/api";

function  Outgoing(){
    const [ orders, setorders ] = useState([]);
    const [ loading, setloading ] = useState(false);
    const [ message, setmessage ] = useState("");

    useEffect(() => {
        async function Harshini(){
            setloading(true);
            setmessage("");
            const token = localStorage.getItem("pietoken");
            try{
               const response = await fetch(`${API}/myorders`, {
                headers : {
                    Authorization : `Bearer ${token}`
                }
               });
               const data = await response.json();
               if(!response.ok){
                throw new Error(  data.message || "failed to fetch");
               };
               setorders(data.orders || []);
            }catch(error){
                console.error(error.message || "server issues")
                setmessage(error.message);
            }finally{
                setloading(false);
            }
        };
        Harshini();
    }, [])
    return (
        <div>
            {loading && <p>loading orders...</p>}
            {message && <p>{message}</p>}
            {orders.length === 0 && !loading && (
                <div> 
                   <img src={noOrders} alt="no orders" width="120"/>
                    <h3>No orders yet</h3>
                    <p> your ordered food will appear here.</p>
                </div>
            )};
            {orders.map((item) => (
                <div key={item._id}> 
                    <img src={item.food.images[0].imageUrl} alt={item.food.title} width="120"/>
                    <p>{item.food.title}</p>
                    <p>{item.provider.name}</p>
                    <p>{item.provider.email}</p>

                     <p>Quantity: {item.quantity}</p>
                    <p>Total Price: ₹{item.totalPrice}</p>
                    <p>Delivery Type: {item.deliveryType}</p>
                    <p>Status: {item.status}</p>
                 {item.deliveryType === "delivery" && (
                    <p>Address: {item.deliveryAddress}</p>
                )}
                </div>
            ))}
        </div>
    )
};

export default Outgoing;