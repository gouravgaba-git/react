import { useContext } from "react"
import { Cartcontext } from "./context/context"

export default function Item(prop){
    const cartcont = useContext(Cartcontext);
    const cartadd = () =>{
        cartcont.setitem([...cartcont.item, {name :prop.name,price :prop.price}]);
    }
    return(
        
        <>
        <h2>{prop.name} - price : ${prop.price}</h2>
        <button onClick={cartadd}>Add to cart</button>
        </>
    )
}