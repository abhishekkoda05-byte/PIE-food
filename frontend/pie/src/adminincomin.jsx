import { useState, useEffect } from "react" 


function AdminIncoming(){
   const [ request, setrequest ] = useState([]);
   const [loading, setloading ] = useState(false);
   const [ message, setmessage ] = useState("");

   useEffect(() => {
   async function Harshini(){
      const token = localStorage.getItem("pieadminuser");
     setloading(true);
     setmessage("");
     try{
      const response  = await fetch("http://localhost:3000/api/incoming", {
        method : "GET",
        headers : {
            Authorization : `Bearer ${token}`
        }
      });
      const data = await response.json();
      if( !response.ok){
        throw new Error(data.message || "failed to fetch data");
      }
      setrequest(data.application);
     }catch(error){
        console.error(error.message || "server issues");
        setmessage(error.message)
     }finally{
        setloading(false);
     }
   };
   Harshini();
   }, []);

   async function Accept(id){
    const token = localStorage.getItem("pieadminuser");
    setloading(true);
    setmessage("");
    try{
       const response = await fetch(`http://localhost:3000/api/${id}/approve`, {
        method : "PATCH",
        headers : {
            Authorization : `Bearer ${token}`
        }
       })
       const data = await response.json();
       if(!response.ok){
        throw new Error(data.message || "failed to accept");
        
       }
       alert("request accepted");
        setrequest((prev) => prev.filter((user) => user._id !== id));
    }catch(error){
        console.error(error.message || "server issues");
        setmessage(error.message)
    }finally{
        setloading(false);
    }
   }

   //reject 
      async function Reject(id){
    const token = localStorage.getItem("pieadminuser");
    setloading(true);
    setmessage("");
    try{
       const response = await fetch(`http://localhost:3000/api/${id}/rejected`, {
        method : "PATCH",
        headers : {
            Authorization : `Bearer ${token}`
        }
       })
       const data = await response.json();
       if(!response.ok){
        throw new Error(data.message || "failed to accept");
        
       }
       alert("request rejected");
       
    }catch(error){
        console.error(error.message || "server issues");
        setmessage(error.message)
    }finally{
        setloading(false);
    }
   }
    return (
        <>
          <h1 className="admin-requests-title">incoming requests</h1>
          {loading && <p className="admin-loading">Loading requests...</p>}

           {message && <p className="admin-message">{message}</p>}
          {request.map((user) => (
            <div className="admin-request-card" key={user._id}>
                <p className="admin-request-detail admin-request-location">{user.location}</p>
                <p className="admin-request-detail admin-request-phone">{user.phoneNumber}</p>
                <p className="admin-request-detail admin-request-bio">{user.bio}</p>
                <p className="admin-request-detail admin-request-email">{user.email}</p>
                <p className="admin-request-name">{user.name}</p>
                <button className="admin-action-button admin-accept-button" onClick={() => Accept(user._id)} disabled={loading}>{loading ? "accepting.." : "accept"}</button>
                <button className="admin-action-button admin-reject-button" onClick={() => Reject(user._id)} disabled={loading}>{loading ? "rejecting.." : "reject"}</button>
            </div>
          ))}
        </>
    )
}
export default  AdminIncoming ;