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
    <div className='dark:bg-zinc-800 bg-red-100 w-11/12 sm:w-3/4 md:w-2/3 lg:w-1/2 h-14 md:h-16 dark:text-white text-zinc-800 pr-3 md:pr-5 mx-auto my-2 md:my-4 rounded-full border border-zinc-300 dark:border-zinc-700 flex p-1 shadow-md'>
          <input
            type='text'
            value={query}
            onKeyDown={isEnter}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Ask me anything'
            className='p-2 md:p-3 w-full h-full outline-none bg-transparent rounded-l-full'
          />
          <button
            onClick={() => {
              if (query.trim() !== '') {
                askQuery()
              }
            }}
            className='cursor-pointer dark:bg-zinc-900 bg-white/40 dark:text-white text-zinc-800 dark:hover:bg-zinc-950 hover:bg-white/60 transition-colors rounded-full px-4 py-1 text-center text-sm md:text-base font-medium'
          >
            Ask
          </button>
        </div>
  )
}

export default SearchBox
