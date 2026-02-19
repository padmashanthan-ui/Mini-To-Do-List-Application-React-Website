import React from 'react'
import { useState, useEffect } from 'react';
import { MdDelete } from "react-icons/md";
import { MdModeEditOutline } from "react-icons/md";
import { SiTokyometro, SiXdotorg } from "react-icons/si";

export default function Todo() {

  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);


  const [task, setTask] = useState("");
  const [list, setList] = useState(()=>{
    const saved = localStorage.getItem("list")
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(()=>{
    localStorage.setItem("list",JSON.stringify(list))
  },[list]);

  const [edit, setEdit] = useState(null);
  const [filter, setFilter] = useState("all")
  // ----------------------------
  const taskAddUpdate = () => {
    if (task.trim() === "") return;

    if (edit !== null) {
      const update = [...list];
      update[edit].text = task;
      setList(update);
      setEdit(null);
    }
    else {
      setList([...list, { text: task, done: false }])
    }
    setTask("")
  }
  // ----------------------------
  const taskEdit = (index) => {
    setTask(list[index].text)
    setEdit(index)
  }
  // ---------------------------
  const taskDelete = (index) =>{
    setList(list.filter((_,i)=> i !== index))
  }
  // ---------------------------
  const complete = (index) =>{
    const completed = [...list];
    completed[index].done = !completed[index].done;
    setList(completed)
  }
  // ----------------
  const filterList = list.filter((item)=>{
    if(filter === "completed") return item.done;
    if(filter === "pending") return !item.done;
    return true;
  })
  return (
    <section className='h-screen flex justify-center items-center'>
      <div className='w-[600px]  bg-[whitesmoke] whole'>
        <div className='bg-slate-700 flex justify-between items-center p-2 ' >
          <h1 className=' text-[18px] md:text-2xl text-white font-semibold md:ps-10 flex items-center gap-2'><SiTokyometro/>To Do List App</h1>
          <div className='text-center bg-white rounded-lg px-2 md:px-4 '>
            <h2 className='font-semibold text-sm '>{time.toLocaleTimeString()}</h2>
            <h2 className='font-semibold text-sm '>{time.toLocaleDateString()}</h2>
          </div>
        </div>
        <div className='text-center p-2 h-20'>
          <h1 className='font-bold text-2xl md:text-4xl text-slate-700'>My Tasks</h1>
          <p className='pt-1 text-gray-600' style={{ fontWeight: "600" }}>Stay Productive Every Day</p>
        </div>
        <div>
          <form action="" className='bg-gray-50 w-[90%] m-auto py-5 text-center shadow rounded-xl' onSubmit={(e) => { e.preventDefault(); taskAddUpdate(); }} >
            <input type="text" placeholder='Add a new task...' className='border-2-gray px-3 py-1.5 md:w-[300px] rounded md:rounded-s-[7px] shadow'
              onChange={(e) => setTask(e.target.value)} value={task} />
            <button type='submit' className="bg-blue-700 text-white  md:text-[15px] font-semibold md:w-[100px] py-[7px] ms-[-7px] rounded-[10px] border-t border-blue-700"
            >{edit !== null ? "Update" : "AddTask"}</button>
          </form>
        </div>
        <div className="flex justify-center mb-4  mt-5 ">
          <button onClick={() => setFilter("all")} className={`px-3 py-1 ${ filter === "all" ? "bg-blue-600 text-white rounded" : "bg-white"}`}>
            All
          </button>
          <button onClick={() => setFilter("completed")} className={`px-3 py-1 ${filter === "completed" ? "bg-blue-600 rounded text-white" : "bg-white"}`}>
            Completed
          </button>
          <button onClick={() => setFilter("pending")} className={`px-3 py-1 ${filter === "pending" ? "bg-blue-600 text-white rounded" : "bg-white"}`}>
            Pending
          </button>
        </div>
        <div>
          {filterList.length === 0 ? (
            <p className="text-center text-gray-500 font-semibold pb-3">No Task Added</p>
            ) : (
          <ul className='w-[80%] m-auto my-10 bg-white rounded-xl px-3 overflow-y-scroll min-[200px] '>
            {filterList.map((t, index) => (
              <li key={index} className="flex justify-between items-center flex-wrap p-1" >
                <span className={`flex-1 p-2 cursor-pointer rounded-2xl  w-[100%] whitespace-pre-wrap break-words ${t.done ? "line-through text-gray-500 bg-gray-50" : "bg-white"} `} onClick={(e)=> complete(index)}  >
                  {t.text}
                </span>
                <div className='flex justify-evenly w-30 items-center m-auto' >
                  <button className='text-slate-800 text-2xl p-1 hover:text-green-600 duration-300 cursor-pointer' onClick={() => taskEdit(index)}><MdModeEditOutline /></button>
                  |
                  <button className='text-slate-800 text-2xl p-1 hover:text-red-600 duration-300 cursor-pointer' onClick={(e)=> taskDelete(index)}><MdDelete /></button>
                </div>
              </li>
            ))}
          </ul >
            )}  
        </div >
      </div>
    </section >
  )
}
