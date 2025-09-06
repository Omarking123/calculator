import React, { useState } from 'react'

export default function Home() {
      
    
    const [display,setdisplay]=useState("3");
    const clear = () => setdisplay("0");
    

    const handleClick =(value)=>{
        setdisplay((prev)=>(prev=="0"?value :prev +value));   
    }
    
  return (
    <>

    <div className='  flex flex-col items-center justify-center h-screen' >
        <div className=' flex flex-col items-center gap-2 justify-center w-[400px] h-[500px] bg-red-500'>
            <div  className=' w-1/3 bg-white '>{display}</div>
            <div className="flex gap-2">
            {["+", "-", "*", "/"].map((op, index) => (
              <div
                key={index}
                onClick={() => handleClick(op)}
                className="w-10 h-10 bg-black text-white flex items-center justify-center cursor-pointer"
              >
                {op}
              </div>
            ))}
          </div>
            <div className='flex gap-2'>
                <div  className=' w-10 h-10 bg-black text-white flex  items-center justify-center'>1</div>
                <div  className=' w-10 h-10 bg-black text-white flex  items-center justify-center'>2</div>
                <div  className=' w-10 h-10 bg-black text-white flex  items-center justify-center'>3</div>
            </div>
            <div className='flex gap-2'>
                <div  className=' w-10 h-10 bg-black text-white flex  items-center justify-center'>4</div>
                <div  className=' w-10 h-10 bg-black text-white flex  items-center justify-center'>5</div>
                <div  className=' w-10 h-10 bg-black text-white flex  items-center justify-center'>6</div>
            </div>
            <div    className='flex gap-2'>
                <div className=' w-10 h-10 bg-black text-white flex  items-center justify-center'>7</div>
                <div className=' w-10 h-10 bg-black text-white flex  items-center justify-center'>8</div>
                <div  className=' w-10 h-10 bg-black text-white flex  items-center justify-center' >9  </div>
            </div>

            <div onClick={clear}
            className="w-10 h-10 bg-yellow-500 text-black flex items-center justify-center cursor-pointer" >
                C</div>
            
            
        </div>
    </div>
    </>
  )
}
