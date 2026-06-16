import React, { useEffect, useRef, useState } from 'react'
import { API_KEY, URL } from './constants'
import Answer from './component/Answer'
import RecentSearch from './component/RecentSearch'
import QuestionAnswer from './component/QuestionAnswer'
import SearchBox from './component/SearchBox'

const App = () => {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState([])
  const [recentHistory, setRecentHistory] = useState(JSON.parse(localStorage.getItem('history')))
  const [selectedHistory, setSelectedHistory] = useState(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const scrollToAns = useRef()
  const [loader, setLoader] = useState(false)


  const askQuery = async () => {
    if (!query && !selectedHistory) {
      return false
    }

    if (query) {
      if (localStorage.getItem('history')) {
        let history = JSON.parse(localStorage.getItem('history'));
        history = [query, ...history]
        localStorage.setItem('history', JSON.stringify(history))
        setRecentHistory(history)
      } else {
        localStorage.setItem('history', JSON.stringify([query]))
        setRecentHistory([query])
      }
    }

    try {
      let payLoadData = query ? query : selectedHistory

      setLoader(true)
      let response = await fetch(URL + `?key=${API_KEY}`, {
        method: 'POST',
        body: JSON.stringify({
          contents: [{
            parts: [{ text: payLoadData }],
          }],
        }),
      })
      response = await response.json()

      let data = response.candidates[0].content.parts[0].text
      data = data.split('* ')
      data = data.map((ele) => ele.trim()).filter(Boolean)

      setResult((prev) => [...prev, { type: 'q', text: payLoadData }, { type: 'a', text: data }])
      setLoader(false)
      setQuery('')
    } catch (e) {
      setResult('Something went wrong!')
    }

  }




  useEffect(() => {
    if (selectedHistory) {
      console.log(selectedHistory);
      askQuery()
    }
  }, [selectedHistory])

  useEffect(() => {
    if (scrollToAns.current) {
      scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight
    }
  }, [result])

  //dark mode featue
  const [darkMode, setDarkMode] = useState('dark')
  useEffect(() => {
    console.log(darkMode);
    if (darkMode == 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')

    }


  }, [darkMode])
  return (
    <div className={darkMode == 'dark' ? 'dark' : 'light'}>
      <div className='flex flex-col md:grid md:grid-cols-5  text-center h-screen overflow-hidden'>

        <RecentSearch 
          recentHistory={recentHistory} 
          setSelectedHistory={setSelectedHistory} 
          setRecentHistory={setRecentHistory} 
          isSidebarOpen={isSidebarOpen} 
          setIsSidebarOpen={setIsSidebarOpen} 
        />

        <div className='flex-1 md:col-span-4 p-4  flex flex-col overflow-hidden justify-between '>
          {/* header containing menu button, greeting, and mode select in one line */}
          <div className='flex items-center justify-between gap-2 p-2  dark:border-zinc-800/50 mb-4'>
            {/* Left: Hamburger menu toggle */}
            <div className='flex items-center md:w-1/4 justify-start'>
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className='md:hidden p-2 rounded-lg hover:bg-red-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 cursor-pointer'
                aria-label="Open sidebar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
              </button>
            </div>
            
            {/* Middle: greeting */}
            <h1 className='text-sm sm:text-lg md:text-3xl lg:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-red-700 to-blue-700 font-bold truncate text-center flex-1'
            >Hello User, Ask me Anything</h1>
            
            {/* Right: light/dark mode select */}
            <div className='flex items-center md:w-1/4 justify-end'>
              <select onChange={(event => setDarkMode(event.target.value))}
                value={darkMode}
                className='outline-none rounded-xl dark:text-zinc-200 dark:bg-zinc-800 bg-red-100 border border-zinc-300 dark:border-zinc-700 px-2 py-1 text-xs sm:text-sm shadow-sm cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors'>
                <option value="dark">dark</option>
                <option value="light">light</option>
              </select>
            </div>
          </div>
          {/* for spinner */}
          {loader ? <div role="status" className="my-2">
            <svg aria-hidden="true" className="inline w-8 h-8 md:w-10 md:h-10 text-gray-200 animate-spin fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
              <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
            </svg>
            <span className="sr-only">Loading...</span>
          </div> : null
          }

          <div ref={scrollToAns} className='w-full flex-1 dark:text-zinc-400 text-zinc-700 overflow-auto my-4  mx-auto px-4'>
            <ul className='w-full flex flex-col gap-3'>
              {result.map((item, idx) => {
                return <QuestionAnswer key={idx} item={item} idx={idx} />
              })}
            </ul>
          </div>

          {/* search box */}
          <SearchBox query={query} askQuery={askQuery} setQuery={setQuery} />
        </div>
      </div>
    </div>
  )
}

export default App
