import  { useState } from 'react'

const Counter = () => {

    const [count, setCount] = useState(0)


  return (
    <div className='flex justify-center '>
        <h2 className='text-2xl font-bold mb-4'>
            Emoji Counter 😂: {count}
            <button 
                className='ml-4 px-4 py-2 bg-blue-500 text-white rounded'
                onClick={() => setCount(count + 1)}
            >
                +
            </button>
            <button 
            disabled={count === 0}
             className='ml-4 px-4 py-2 bg-blue-500 text-white rounded'
             onClick={()=> setCount(count - 1)}>
              -
            </button>
            <button 
             className='ml-4 px-4 py-2 bg-blue-500 text-white rounded'
             onClick={()=> setCount(0)}>
               ↺
            </button>
            
                {count === 10 ? alert("Congratulations! You've reached 10 clicks!"): null}

        </h2>
    </div>
  )
}

export default Counter