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
      <div className='grid grid-cols-5 text-center h-screen'>

        {/* light/dark mode */}
        <select onChange={(event => setDarkMode(event.target.value))}
          className='fixed  outline-none rounded-2xl dark:text-zinc-200 
           bottom-1  p-5'>
          <option value="dark">dark</option>
          <option  value="light">light</option>
        </select>
        <RecentSearch recentHistory={recentHistory} setSelectedHistory={setSelectedHistory} setRecentHistory={setRecentHistory} />

        <div className='col-span-4 p-10   '>
          {/* greeting to user */}
          <h1 className='text-4xl p-2 bg-clip-text text-transparent bg-gradient-to-r from-red-700 to-blue-700'
          >Hello User, Ask me Anything</h1>
          {/* for spinner */}
          {loader ? <div role="status">
            <svg aria-hidden="true" className="inline w-10 h-10  text-gray-200 animate-spin fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
              <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
            </svg>
            <span className="sr-only">Loading...</span>
          </div> : null
          }

          <div ref={scrollToAns} className='container h-120 dark:text-zinc-400 text-zinc-700  overflow-y-auto'>
            <ul className='w-full flex flex-col gap-1'>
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
