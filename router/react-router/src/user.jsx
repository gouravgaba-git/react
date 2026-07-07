import { useParams } from "react-router-dom"

export default function User(){
    const params = useParams();
return (
    <>
    <h1>hey user {params.user}</h1>
    </>
)
}