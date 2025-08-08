import { useEffect, useState } from "react"
import img from "./img.jpg"
import img2 from "./logo.png"
import axios from "axios"

function App (){
  const [data, setData]=useState([])
  const [count, setcount]=useState(0)

  function handleCount(){
    setcount(count +1)

  }

  function handleData(){
    axios.get("https://fakestoreapi.com/products").then((response)=>{
      setData(response.data)
    })
  }
   useEffect(()=>{
    handleData()
  },[]) 
  return <>
  <div>
  <div className="flex justify-between bg-[#3a4f4f] items-center text-orange-100 py-4 sm:px-10 px-4">
    <div className="flex gap-2 items-center">
      <img className="w-14 bg-stone-50 rounded-full" src={img2} alt="" />
    <h1 className="text-4xl font-semibold">CStore..</h1>
    </div>
      <ul className="sm:flex hidden gap-10 text-3xl cursor-pointer duration-300 ">
        <li className="text-stone-500 hover:text-stone-300">Home</li>
        <li className="hover:text-stone-300">About</li>
        <li className="hover:text-stone-300">Contact Us</li>
      </ul>
      <div className="relative text-orange-100 sm:pr-0 pr-6">
      <i className="fa-solid fa-shopping-cart text-4xl "></i><span className="absolute right-200 font-semibold -top-5 text-2xl">{`(${count})`}</span>
      </div>
  </div>
  <div className="sm:flex md:flex block justify-center gap-11 items-center mt-11">
    <div  className="sm:w-[47%]  max-w-3xl text-center sm:text-left ">
      <h1 className="lg:text-5xl text-5xl md:text-4xl font-semibold ">Best Place For Shopping In Your Area</h1>
      <p className="text-3xl mt-6">We got you everything that you need. visit us any whare and any time</p>
      <button onClick={handleCount}  className="bg-[#3a4f4f] text-orange-100 mt-10 px-20 py-4 rounded-xl text-2xl font-semibold">Explore More</button>
    </div>
    <div className="sm:mt-0 mt-10">
    <img className="lg:w-[450px] w-[360px] md:w-[300px] sm:ml-0 ml-3 h-[300px] rounded-2xl" src={img} alt="" />
    </div>
  </div>
  <div className="grid lg:grid-cols-4 grid-cols-1 md:grid-cols-2 mt-10">
  {
    data.map((item)=>{
      
      return <> 
      <div className="lg:w-[300px] w-[370px] md:w-[400px] h-[400px] border-b-2 border-black   mt-[4rem] ml-2 bg-teal-950  rounded-lg">
    <img className="lg:w-[320px] w-full md:w-full md:h-60 lg:h-56 h-64 rounded-t-lg bg-teal-100  "  src={item.image} alt="" />
    <div className="flex justify-between mt-5 px-2 text-white">
      <h1 className="lg:text-xl md:text-3xl text-3xl font-semibold">{item.category}</h1>
      <h1 className="text-4xl font-semibold">${item.price}</h1>
    </div>
  <button className="bg-[#3a4f4f] text-orange-100 lg:mt-10 mt-6 md:mt-5 px-20 lg:ml-8 ml-20  py-3 rounded-2xl text-[18px] font-semibold hover:bg-[#476969]">Add Cart</button>
  </div>
  </> 
  })
}
</div>

    <div>

    </div>
    <div className="bg-[#3a4f4f] text-orange-100 text-center py-3 mt-10">
      <h1 className="sm:text-4xl text-2xl font-semibold">All Rigths reserved Kulane...</h1>
    </div>
    </div>  
  
  </>
}
export default App