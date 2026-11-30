import { useState, useEffect } from "react";
import { useNavigate} from "react-router-dom"
import noOrders from "../assets/no_orders.png"
import "../assets/css/Outgoing.css"
import APi from "../api";
const API = `${APi}/api`;

function  Outgoing(){
    const navigate = useNavigate();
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
        <div className="outgoing-page">
            <button className="outgoing-back-button" onClick={() => navigate(-1)}>Back</button>
            {loading && <p className="outgoing-loading">loading orders...</p>}
            {message && <p className="outgoing-message">{message}</p>}
            {orders.length === 0 && !loading && (
                <div className="outgoing-empty-state"> 
                   <img className="outgoing-empty-image" src={noOrders} alt="no orders" width="120"/>
                    <h3 className="outgoing-empty-title">No orders yet</h3>
                    <p className="outgoing-empty-text"> your ordered food will appear here.</p>
                </div>
            )};
            {orders.map((item) => (
                <div className="outgoing-order-card" key={item._id}> 
                    <img className="outgoing-food-image" src={item.food.images[0].imageUrl} alt={item.food.title} width="120"/>
                    <p className="outgoing-food-title">{item.food.title}</p>
                    <p className="outgoing-provider-name">{item.provider.name}</p>
                    <p className="outgoing-provider-email">{item.provider.email}</p>

                     <p className="outgoing-detail outgoing-quantity">Quantity: {item.quantity}</p>
                    <p className="outgoing-detail outgoing-total">Total Price: ₹{item.totalPrice}</p>
                    <p className="outgoing-detail outgoing-delivery-type">Delivery Type: {item.deliveryType}</p>
                    <p className={`outgoing-order-status outgoing-status-${item.status}`}>Status: {item.status}</p>
                 {item.deliveryType === "delivery" && (
                    <p className="outgoing-detail outgoing-address">Address: {item.deliveryAddress}</p>
                )}
                </div>
            ))}
        </div>
    )
};

export default Outgoing;