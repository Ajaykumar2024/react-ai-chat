import React from 'react'

const RecentSearch = ({recentHistory, setSelectedHistory,setRecentHistory}) => {

    const clearHistory = () => {
    localStorage.removeItem('history')
    setRecentHistory([])
  }
    return (
        <div className='col-span-1 dark:bg-zinc-800 bg-red-100 border dark:border-zinc-700 border-red-300'>

            <h1 className='text-xl   mt-3  dark:text-white text-zinc-800 flex text-center justify-center'>
                <span>Recent Search</span>
                <button
                    onClick={clearHistory}
                    className='ml-2  hover:text-zinc-200 cursor-pointer'>
                    <svg className='fill-zinc-800 dark:fill-amber-50' xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="23px" fill="#e3e3e3"><path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" /></svg>
                </button>
            </h1>

            <ul className='text-left overflow-auto   '>
                {recentHistory && recentHistory.map((item, idx) => {
                    return <li key={idx}
                        onClick={() => {
                            setSelectedHistory(item)
                        }}
                        className='pl-5 p-1 truncate dark:text-zinc-400 text-zinc-700 cursor-pointer
                         dark:hover:bg-zinc-700 dark:hover:text-zinc-200 hover:bg-red-200 hover:text-zinc-800'>
                        {item}</li>
                })
                }
            </ul>
        </div>
    )
}

export default RecentSearch
