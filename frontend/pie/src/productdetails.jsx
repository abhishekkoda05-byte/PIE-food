import { useState, useEffect} from "react";
import { useParams, useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api/upload";
const token = localStorage.getItem("pietoken")


function FetchFood(){
    const { id } = useParams();
    const navigate = useNavigate();
    const [food, setfood] = useState(null);
    const [loading, setloading ] = useState(false);
    const [error, seterror] = useState("");
     useEffect(() => {
        async function Food(){
            setloading(true);
            try{
             const response = await fetch(`${API}/${id}`,{
                
                headers : {
                    Authorization : `Bearer ${token}`
                }
             });
             const data = await response.json();
             if(!response.ok){
                throw new Error(data.message || "failedn to fetch data");
             };
             setfood(data.data);
            }catch(error){
                seterror(error.message);
            }finally{
                setloading(false);
            }
        }
        Food();
     }, [id]);
     if(loading){
        return <p>loading product details ..</p>
     }
     if(error){
        return <p>{error}</p>
     };
     if(!food) {
    return <p>Food not found</p>;
}
    return (
        <>
           <button onClick={() => navigate(-1)}>Back</button>
          <p>food detaails</p>
          {food.images?.map((image) => (
            <img key={image._id} src={image.imageUrl} alt={image.tite} width="150" />
          ))};
          <p>{food.title}</p>
          <p>{food.price}</p>
          <p>{food.description}</p>
          <p>{food.location}</p>
          <button onClick={() => navigate(`/order/${food._id}`)}>order</button>
        </>
    )
};

export default FetchFood;