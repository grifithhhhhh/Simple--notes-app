import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
  const [text, settext] = useState('')
  const [task, settask] = useState([])

  const btnClicked = (e)=> {
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({title,text})
    console.log(copyTask);
      
      settask(copyTask)
      settitle('')
      settext('')


  }
      const deleteNote = (index) => {
      const copyTask = [...task]
      copyTask.splice(index, 1)
      settask(copyTask)
}


  return (
    <div className=' flex border-2 bg-amber-200 p-3 lg:flex-row flex-col  h-screen'> 

      <div className=' border-2 bg-amber-300 w-full lg:w-1/2 p-4'>
        <form onSubmit={btnClicked} className=' flex flex-col min-h-fit'>

              <h1 className='font-bold text-4xl mb-3 '>New Notes</h1>
              <input value={title} onChange={(e)=>{
                settitle(e.target.value)
              }} type="text" placeholder='Enter the title here'  className=' p-3 font-bold bg-amber-100 text-black border-2 m-2'/>
             
              <textarea  value = {text} onChange={(e)=>{
                settext(e.target.value)
              }}  type="text" placeholder='Write the details' className=' p-3 h-40 bg-amber-100 text-black border-2 m-2'></textarea>
              <button className='bg-amber-50 hover:bg-amber-600 border-2 text-black font-bold p-3 m-2'>Add Note</button>


        </form>
      </div>



      <div className='border-2 bg-amber-500 w-full lg:w-1/2 p-4  overflow-y-scroll '>
            
            <h1 className='font-bold text-4xl mb-5 '>Recent Notes</h1>
            <div className=' flex flex-wrap '>
                {task.map(function(elem,idx){
                    return <div className=' flex flex-col bg-amber-200  w-52 h-62 border-2 m-2  text-ends p-2 rounded-2xl '>
                    <h1 className='font-bold text-2xl mb-1  max-w-48 '>{elem.title}</h1>
                    <p className='p-2 text-gray-900 font-bold max-w-48 wrap-break-word'>{elem.text}</p>
                    <button onClick={()=>{
                      deleteNote(idx)
                    }} className='p-2 bg-red-700 mt-auto text-white rounded-2xl '>Delete Note</button>
                    </div>
                })}
          

          
         
        </div>
      </div>
    </div>
  )
}

export default App