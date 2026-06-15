import React from 'react'

const SearchBox = ({query,askQuery,setQuery}) => {
    
      const isEnter = (e) => {
        // console.log(e.key);
        if (e.key === 'Enter') {
          if (query.trim() !== '') {
            askQuery()
          }
        }
      }
  return (
    <div className='dark:bg-zinc-800 bg-red-100 w-1/2 h-16 dark:text-white text-zinc-800 pr-5 m-auto rounded-full border border-zinc-700 flex p-1'>
          <input
            type='text'
            value={query}
            onKeyDown={isEnter}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Ask me anything'
            className='p-3 w-full h-full outline-none'
          />
          <button
            onClick={() => {
              if (query.trim() !== '') {
                askQuery()
              }
            }}
            className='cursor-pointer dark:bg-zinc-900  rounded-full px-4 py-1 text-center'
          >
            Ask
          </button>
        </div>
  )
}

export default SearchBox
