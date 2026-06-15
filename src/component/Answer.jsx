import React, { useEffect, useState } from 'react'
import { checkHeading, repalceHeadingStars } from './helper';
import ReactMarkdown from 'react-markdown'
import   SyntaxHighlighter from 'react-syntax-highlighter';
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';


const Answer = ({ ans, idx, totalResult, type }) => {
  const [heading, setHeading] = useState(false)
  const [answer, setAnswer] = useState(ans)

  useEffect(() => {
    // console.log(ans);
    if (checkHeading(ans)) {
      setHeading(true)
      setAnswer(repalceHeadingStars(ans))
    } else {
      setHeading(false)
      setAnswer(ans)
    }

  }, [ans])


  const render = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '')

      return !inline && match ? (
        <SyntaxHighlighter
          {...props}
          PreTag="div"
          children={String(children).replace(/\n$/, '')}
          language={match[1]}
          style={dark}
        />
      ) : (
        <code {...props} className={className}>
          {children}
        </code>
      )

    }
  }
  return (
    <>
      {
        idx == 0 && totalResult > 1 ? <span className=' pt-2 block text-xl  font-bold' >{answer}</span> :
          heading ? <span className='pt-2 block font-bold text-xl'>{answer}</span>
            : <span className={type == 'q' ? 'pl-1' : 'pl-5 text-lg'} >
              <ReactMarkdown components={render}>
                {answer}
              </ReactMarkdown>
            </span>
      }

    </>
  )
}

export default Answer
