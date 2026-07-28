import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //   fetch('https://api.github.com/users/Abinash-Bhutia')
    //   .then(response => response.json())
    //   .then(data => {
    //     console.log(data);
    //     setData(data)
    //   })
    // }, [])
    
  return (
    <div className='text-center bg-gray-500 text-white text-3xl p-3 m-4'>Github Followers : {data.followers}
    <img src={data.avatar_url} alt="Git Pic" width={300}/>
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/Abinash-Bhutia')
    return response.json()
}

///---- notes:
/// we can fetch data fro any 'api' using 'useEffect' or also through using "router loader & useLoaderData hook"

// useLoaderData() is a React Router hook used to access the data returned by a loader function.

// useEffect() => Fetches data after the component renders

// --- Why do we use useLoaderData()?

// Instead of fetching data inside useEffect(), React Router can fetch the data before the component is rendered.

// This means:

// ✅ Gets data before the component renders
// ✅ Data is ready when the page loads.
// ✅ No loading state caused by waiting for useEffect.
// ✅ Keeps fetching logic separate from the UI.


/// --- 
// loader() → Fetches the data.
// useLoaderData() → Reads the data returned by the loader.