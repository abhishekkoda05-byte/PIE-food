import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../assets/css/Order.css";
import APi from "../api";
 
const API = `${APi}/api`
function OrderForm(){
    const navigate = useNavigate();
    const { id } = useParams();
    const [ food, setfood ] = useState(null);
    const [ quantity, setquantity ] = useState(1);
    const [ deliveryType, setdeliverType ] = useState("delivery");
    const [ deliveryAddress, setdeliveryAddress ] = useState("");
    const [ loading, setloading ] = useState(false);
    const [ message, setmessage ] = useState("");

    useEffect(() => {
        async function getFood(){
            const token = localStorage.getItem("pietoken");
            try{
              const response = await fetch(`${API}/upload/${id}`, {
                headers : {
                    Authorization : `Bearer ${token}`
                }
              });
              const data = await response.json();
              if(!response.ok){
                throw new Error(data.message || "failed to fetch data ");
              }
              setfood(data.data);
            }catch(error){
                console.error(error.message || "server issues")
            }
        };
        getFood();
    }, [id]);
    async function orderFood(){
        if(deliveryType === "delivery" && !deliveryAddress.trim()){
            alert("please entre your delivery address");
            return;
        }
        try{
            setloading(true);
            setmessage("");
            const token = localStorage.getItem("pietoken");

            const response = await fetch(`${API}/order`,{
                method : "POST",
                headers:{
                    "Content-Type" : "application/json",
                    Authorization : `Bearer ${token}`
                },
                body : JSON.stringify({
                     foodId : id,
                     quantity,
                     deliveryAddress,
                     deliveryType
                })
            });
            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || "failed to fetch data")
            };
              setmessage("Order placed successfully!");

            alert("Order placed successfully 🎉");
        }catch(error){
            console.error(error.message || "server issues");
            setmessage(error.message)
        }finally{
            setloading(false);
        }
    }
    if(!food){
        return <p className="order-state">{message || "loading details..."}</p>
    }
  return (
    <div className="order-page">
        <button className="order-back-button" onClick={() => navigate(-1)}>Back</button>
             <h1 className="order-page-title">place your order </h1>
      
      <img className="order-food-image" src={food.images?.[0]?.imageUrl} alt={food.title} width= "120" />
      <p className="order-food-title">{food.title}</p>
      <p className="order-food-price">{food.price}</p>

      <p className="order-field-label">quantity</p>

      <input
       className="order-input order-quantity-input"
       type="number"
       min="1"
       value={quantity}
       onChange={(e) => setquantity(Number(e.target.value))}
      />
      <br/><br/>
      <p className="order-field-label">delivery type</p>
      <select className="order-input order-delivery-select" value={deliveryType} onChange={(e) => setdeliverType(e.target.value)}>
         <option value="delivery">delivery</option>
         <option value="pickup">pickup</option>
      </select>
          <br /><br /> 
          { deliveryType === "delivery" && (
            <div className="order-address-field">
                <textarea
                 className="order-input order-textarea"
                 value={deliveryAddress}
                 onChange={(e) => setdeliveryAddress(e.target.value)}
                 placeholder = "enter delivery adress"
                />
            </div>
          )}
              <p className="order-total">Total price = ${food.price * quantity}</p>
                 
             <button className="order-submit-button" onClick={orderFood} disabled={loading}>{loading ? "Placing Order..." : "place order"}</button>
             {message && <p className="order-message">{message}</p>}
         </div>
    
)
}


export default OrderForm ; 