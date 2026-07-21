import { useState } from "react";

function App() {
  const [color, setColor] = useState("olive")

  return (
    <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}
    >

      <div className="fixed flex flex-wrap justify-center bottom-20 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">

          <button onClick={() => setColor("red")} className="out line-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "red"}}>Red</button>
          <button onClick={() => setColor("green")} className="out line-none px-4 py-1 rounded-full text-white shadow-lgpp" style={{backgroundColor: "green"}}>Green</button>
          <button onClick={() => setColor("blue")} className="out line-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "blue"}}>Blue</button>
          <button onClick={() => setColor("black")} className="out line-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "black"}}>Black</button>
          <button onClick={() => setColor("white")} className="out line-none px-4 py-1 rounded-full text-black shadow-lg" style={{backgroundColor: "white"}}>White</button>
          <button onClick={() => setColor("yellow")} className="out line-none px-4 py-1 rounded-full text-black shadow-lg" style={{backgroundColor: "yellow"}}>Yellow</button>
          <button onClick={() => setColor("orange")} className="out line-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "orange"}}>Orange</button>
          <button onClick={() => setColor("violet")} className="out line-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "violet"}}>Violet</button>
          <button onClick={() => setColor("grey")} className="out line-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "grey"}}>Grey</button>
          <button onClick={() => setColor("pink")} className="out line-none px-4 py-1 rounded-full text-black shadow-lg" style={{backgroundColor: "pink"}}>Pink</button>
        </div>
      </div>
    </div>
  )
}

export default App


/// --- Notes: -----
// onClick= {setColor}        =>  'onClick' expect a function not a function refrence so we are not use this, but this is also work, but we can't set any paraeter there.
// onClick= {setColor()}      =>  there function directly executed & returnd some values, but "onClick" method require only functions, not any function returnd value.
// onClick={() => setColor()} =>  so that's why we use the callBack function, because it's give a function,  or there callBack function call a function 