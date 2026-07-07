import { useContext } from "react"
import { countercont } from "./countercontext/countcont"

export default function Counter(){
    const countcontent = useContext(countercont)
const increment = () =>{
    if(countcontent.count < 108){
    countcontent.setcount(countcontent.count + 1)}
    else{
        countcontent.setcount(countcontentcount = 1);
    }
    // if(countcontent.count == 108){
    //     setround(round + 1)
    // }
}
const dec = () =>{
    if(countcontent.count > 0){
    countcontent.setcount(countcontent.count - 1)
    }
}
    return(
        <>
        <div >
        <button onClick={increment}>increment</button>
        <br />
        <button onClick={dec}>decrement</button>
        </div>
        </>
    )
}