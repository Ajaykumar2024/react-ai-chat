import React from 'react'

const RecentSearch = ({ recentHistory, setSelectedHistory, setRecentHistory, isSidebarOpen, setIsSidebarOpen }) => {

    const clearHistory = () => {
        localStorage.removeItem('history')
        setRecentHistory([])
    }
    return (
        <>
            {/* Backdrop overlay for mobile sidebar */}
            {isSidebarOpen && (
                <div 
                    onClick={() => setIsSidebarOpen(false)} 
                    className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
                />
            )}

            {/* Sidebar container */}
            <div className={`
                fixed inset-y-0 left-0 z-40 w-64 dark:bg-zinc-800 bg-red-100 border-r dark:border-zinc-700 border-red-300 p-4 flex flex-col h-full transform transition-transform duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                md:static md:translate-x-0 md:h-screen md:col-span-1 md:flex
            `}>
                {/* Header inside sidebar */}
                <div className="flex items-center justify-between mt-1 md:mt-3 mb-4">
                    <h1 className='text-lg md:text-xl dark:text-white text-zinc-800 flex items-center gap-2'>
                        <span className='font-semibold'>Recent Search</span>
                        <button
                            onClick={clearHistory}
                            className='hover:text-zinc-200 cursor-pointer p-1 rounded-full hover:bg-red-200 dark:hover:bg-zinc-700 transition-colors'
                            title="Clear history">
                            <svg className='fill-zinc-800 dark:fill-amber-50' xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" /></svg>
                        </button>
                    </h1>

                    {/* Close button for mobile sidebar */}
                    <button 
                        onClick={() => setIsSidebarOpen(false)}
                        className="md:hidden p-1 rounded-full hover:bg-red-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 cursor-pointer"
                        aria-label="Close sidebar"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>
                    </button>
                </div>

                {/* Search history list */}
                <ul className='text-left overflow-y-auto flex-1 flex flex-col gap-1 pr-1'>
                    {recentHistory && recentHistory.map((item, idx) => {
                        return (
                            <li key={idx}
                                onClick={() => {
                                    setSelectedHistory(item)
                                    setIsSidebarOpen(false) // Auto-close drawer on mobile selection
                                }}
                                className='pl-4 p-2 rounded-lg truncate dark:text-zinc-400 text-zinc-700 cursor-pointer
                                 dark:hover:bg-zinc-700 dark:hover:text-zinc-200 hover:bg-red-200 hover:text-zinc-800 text-sm transition-all duration-200 border-b border-transparent hover:border-red-300 dark:hover:border-zinc-600'>
                                {item}
                            </li>
                        )
                    })
                    }
                </ul>
            </div>
        </>
    )
}

export default RecentSearch
