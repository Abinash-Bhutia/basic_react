import React from 'react'

function Card({username, btnText="by Default"}) {      // there we can set properties, formate = {username},
  // console.log("props", props);                    // we also need to change in the 'return' HTML that where we wnat to replace the properties
  // console.log(props.username)           // btnText="by Default" => there we set the byDefault things, if anyone not give the value it's in use
  console.log(username)
  
  return (
     <div className="max-w-sm w-full p-6 rounded-xl shadow-xl bg-black border border-zinc-800 hover:border-white transition-all duration-300 hover:scale-105 group">
      <div className="relative overflow-hidden rounded-lg mb-6">
        <img
          src="https://picsum.photos/400/300?random=90"
          alt="Featured content"
          className="object-cover object-center w-full h-48 transition-transform duration-300 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="mb-4">
        <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-white text-black rounded-full mb-3">
          {username}                  {/* there we replace with the properties, so we used*/}
        </span>

        <h2 className="text-xl font-bold text-white mb-2 group-hover:text-gray-300 transition-colors duration-200">
          Modern Design Solutions
        </h2>
      </div>

      <p className="text-gray-400 text-sm leading-relaxed mb-6">
        Discover cutting-edge design patterns and UI components that elevate
        your digital experiences.
      </p>

      <div className="flex items-center justify-between">
        <button className="px-4 py-2 bg-white hover:bg-gray-200 text-black text-sm rounded-lg transition-colors duration-200">
          {btnText}
        </button>

        <div className="flex items-center space-x-1 text-xs text-gray-500">
          <span>234 views</span>
        </div>
      </div>
    </div>
  )
}

export default Card