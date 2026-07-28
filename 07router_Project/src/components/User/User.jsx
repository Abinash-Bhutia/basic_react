import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
  const {userid} = useParams()
  return (
    <div className='bg-gray-500 text-white text-3xl text-center p-4'>User: {userid}</div>
  )
}

export default User

/// --- notes:
// useParams() is a React Router hook that is used to read dynamic values from the URL.