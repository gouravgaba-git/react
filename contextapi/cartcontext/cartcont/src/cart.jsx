import { useContext } from "react"
import { Cartcontext } from "./context/context"

export default function Cart(prop) {
    const cartcont = useContext(Cartcontext);
    const bill = cartcont.item.reduce((a,b) => a + b.price,0);
    
    return(
        <>
       {
        cartcont && cartcont.item.map((item) => (<li>{item.name} - ${item.price}</li>))
       }
        <h5>Total bill : ${bill}</h5>
        
        </>
    )
}