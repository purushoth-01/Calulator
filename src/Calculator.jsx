import { useState } from "react"

function Calculator(){
    const [value,setvalue]=useState("")
    return(
        <>
        <div className="text-center">
        </div>
        <div className="calculator h-dvh flex flex-col gap-2 justify-center items-center text-white text-2xl bg-gray-400">
            <div className=" font-bold text-3xl text-black">
            <h1 className="">REACT CALCULATOR</h1>
            </div>
            <form action="" className=" p-5  w-100 rounded-md bg-indigo-900">
                <div className="">
                    <input type="text" value={value} className="outline h-15 w-full text-right rounded-xl bg-violet-950" />
                </div>
                <div className="flex justify-between">
                    <input type="button" value="AC" onClick={e=>setvalue("")} className="h-15 w-25 m-2 rounded-xl bg-red-900 border-r-4 border-b-4 "/>
                    <input type="button" value="⬅️" onClick={e=>setvalue(value.slice(0,-1))}  className="h-15 w-25 m-2    bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500"/>
                    <input type="button" value="%"   onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2  bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500"/>
                    <input type="button" value="/"   onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2  bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500"/>
                </div>
                <div className="flex justify-between">
                    <input type="button" value="7" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                    <input type="button" value="8" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                    <input type="button" value="9" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                    <input type="button" value="*" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                </div>
                <div className="flex justify-between">
                    <input type="button" value="4" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 "/>
                    <input type="button" value="5" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 "/>
                    <input type="button" value="6" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 "/>
                    <input type="button" value="+" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 "/>
                </div>
                <div className="flex justify-between">
                    <input type="button" value="1" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                    <input type="button" value="2" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                    <input type="button" value="3" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                    <input type="button" value="-" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-25 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                </div>
                <div className="flex justify-between gap-1">
                    <input type="button" value="00" onClick={e=>setvalue(value+e.target.value)} className="h-15 w-18 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                    <input type="button" value="0"  onClick={e=>setvalue(value+e.target.value)} className="h-15 w-18 m-2 bg-sky-900 rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                    <input type="button" value="=" onClick={e=>setvalue(eval(value))} className="flex flex-grow h-15 w-15 m-2 bg-sky-950 text-4xl rounded-xl  border-r-4 border-b-4 border-cyan-500 " />
                </div>

            </form>

        </div>
        </>
    )
}
export default Calculator