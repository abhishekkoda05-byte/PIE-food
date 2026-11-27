import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
 
const API = "http://localhost:3000/api"
function OrderForm(){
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
        return <p>{message || "loading details..."}</p>
    }
 return (
    <div>
             <h1>place your order </h1>
      
      <img src={food.images?.[0]?.imageUrl} alt={food.title} width= "120" />
      <p>{food.title}</p>
      <p>{food.price}</p>

      <p>quantity</p>

      <input
       type="number"
       min="1"
       value={quantity}
       onChange={(e) => setquantity(Number(e.target.value))}
      />
      <br/><br/>
      <p>delivery type</p>
      <select value={deliveryType} onChange={(e) => setdeliverType(e.target.value)}>
         <option value="delivery">delivery</option>
         <option value="pickup">pickup</option>
      </select>
          <br /><br /> 
          { deliveryType === "delivery" && (
            <div>
                <textarea
                 value={deliveryAddress}
                 onChange={(e) => setdeliveryAddress(e.target.value)}
                 placeholder = "enter delivery adress"
                />
            </div>
          )}
              <p>Total price = ${food.price * quantity}</p>
                 
             <button onClick={orderFood} disabled={loading}>{loading ? "Placing Order..." : "place order"}</button>
             {message && <p>{message}</p>}
         </div>
    
 )
}


export default OrderForm ; 