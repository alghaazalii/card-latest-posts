import React, { useEffect, useState } from 'react'

const CardPost = () => {

    const [data, setData] = useState([]);

    const fetchApi = async () => {
        try {
            fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then(json => setData(json))
        } catch (error) {
            console.error(error.message)
        }
    }

    useEffect(() => {
        fetchApi()
    }, [data])

  return (
    <div className='min-h-screen'>
      <nav className='bg-sky-700 text-white p-4 shadow-md rounded-md'>
        <div className='container mx-auto'>
          <h1 className='text-2xl font-bold text-center'>📚 Laslest Posts</h1>
        </div>
      </nav>

      <div className='container mx-auto p-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
          {
            data.map((prev) => (
                <div key={prev.id} className='w-full p-3 border border-gray-400 rounded-md space-y-3'>
                    <h1 className='text-xl font-bold text-sky-700'>{prev.title}</h1>
                    <p className='text-base text-gray-700'>{prev.body}</p>
                    <a className='text-yellow-500 hover:text-sky-700' href="https://jsonplaceholder.typicode.com/posts">
                        Read More ➔
                    </a>
                </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default CardPost