import { useState } from "react"
import {useNavigate } from "react-router-dom"
import "./assets/css/BecomeOne.css"
import API from "./api";

function Form(){
    const navigate = useNavigate();
    const [ loading, setloading ] = useState(false);
    const [ message, setmessage ] =  useState("");
    const [ agree, setagree ] = useState(false);

    async function Harshini(){
        const token = localStorage.getItem("pietoken");
        setloading(true);
        setmessage("");
        try{
           const response = await fetch(`${API}/api/request`, {
            method : "POST",
            headers : {
                Authorization : `Bearer ${token}`
            }
           });
           const data = await response.json();
           if(!response.ok){
            throw new Error(data.message || "failed to send request");
           }
        
           setmessage(data.message);
        }catch(error){
            console.error(error.message || "server issues");
            setmessage(error.message);
        }finally{
            setloading(false);
        }
    }
      return (
         <>
          <button className="provider-back-button" onClick={() => navigate(-1)}>Back</button>
         <button className="provider-details-button" onClick={() => navigate("/OutgoingUser")}>Request Details</button>
         <div className="provider-terms">
    <h3 className="provider-terms-title">Terms & Conditions</h3>

    <p className="provider-terms-text">
        By placing an order through PIE, you agree that food is prepared by
        individual providers and that availability, preparation time, portion
        sizes, and ingredients may vary.
    </p>

    <p className="provider-terms-text">
        Please provide accurate order and delivery details. Customers are
        responsible for informing providers about any allergies or dietary
        restrictions and confirming ingredients before ordering.
    </p>

    <p className="provider-terms-text">
        Order requests are subject to provider acceptance. Delivery or pickup
        depends on the provider's availability and the agreed arrangements.
    </p>

    <p className="provider-terms-text">
        By clicking <strong>Agree & Request</strong>, you confirm that you
        have read and accepted these terms.
    </p>
</div>
        <label className="provider-agreement">
            <input 
            className="provider-checkbox"
            type="checkbox"
            checked={agree}
            onChange={(e) => setagree(e.target.checked)}
            /> 
            i agree to all the terms 
        </label>
          <button className="provider-request-button" onClick={Harshini} disabled={loading || !agree}>{loading ? "requesting.." : "Request"}</button>
          {message && <p className="provider-message">{message}</p>}
        </> 
    );
}

export default Form ;