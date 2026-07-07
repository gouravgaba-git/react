import { useEffect, useState } from "react";

function useGetinfo(currency){
    const [data,setdata] = useState({});
    useEffect(() =>{
        fetch(`https://v6.exchangerate-api.com/v6/5f5deeb92e0976b0cdc4d7fc/latest/${currency}`)
        .then((res) => res.json())
        .then((res) => setdata(res["conversion_rates"]) )
    },[currency])
    return data;
}
export default useGetinfo;