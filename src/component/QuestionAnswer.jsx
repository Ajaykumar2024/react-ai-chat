import React from 'react'
import Answer from './Answer'

const QuestionAnswer = ({item ,idx}) => {
    return (
        <div   className={item.type == 'q' ? 'flex justify-end ' : ''}>
            {
                item.type === 'q' ? (
                    <li
                        className='text-right p-1  mr-5 dark:bg-zinc-700 bg-red-100 rounded-tl-3xl
                         rounded-br-3xl rounded-bl-3xl border-8 dark:border-zinc-700 border-red-100 w-fit '
                        key={`q-${idx}`}
                    >
                        <Answer ans={item.text} totalResult={1} idx={idx} type={item.type} />
                    </li>
                ) : (
                    item.text.map((ansItem, ansIdx) => {
                        return (
                            <li className='text-left' key={`a-${idx}-${ansIdx}`}>
                                <Answer ans={ansItem} totalResult={item.text.length} idx={ansIdx} type={item.type} />
                            </li>
                        )
                    })
                )
            }
        </div>
    )
}

export default QuestionAnswer
