import { useEffect, useState } from "react";

// create custom hooks
function useCurrencyInfo(currency){
    const [data, setData] = useState({})             // initially state was empty
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res) => res.json())                // Convert response into JSON
        .then((res) => setData(res[currency]))   // there we update the 'state'
        console.log(data);    

    }, [currency])              //The component has mounted there, so run the useEffect()
    console.log(data);
    return data
}
export default useCurrencyInfo;

//-- useEffect(() => {},[curr]) => it runs when the dependency will change 

//-- setData() does not update data immediately.
// => It tells React:-
// => "Please update the 'state' after this function finishes."

//--- when we call any 'api', data is comes in 'string formate', we need to change that into 'json formate'

