'use client'
import React, { useState, useEffect } from 'react'

type Props = {
    content: string
}

const TypingAnimation = ({content}: Props) => {
    const [displayText, setDisplayText] = useState('')
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        if (!isDeleting && currentIndex < content.length) {
            const timeout = setTimeout(() => {
                setDisplayText(prev => prev + content[currentIndex])
                setCurrentIndex(prev => prev + 1)
            }, 50)
            return () => clearTimeout(timeout)
        } else if (isDeleting && currentIndex > 0) {
            const timeout = setTimeout(() => {
                setDisplayText(prev => prev.slice(0, -1))
                setCurrentIndex(prev => prev - 1)
            }, 50)
            return () => clearTimeout(timeout)
        } else if (currentIndex === content.length) {
            const timeout = setTimeout(() => {
                setIsDeleting(true)
            }, 2000)
            return () => clearTimeout(timeout)
        } else if (currentIndex === 0) {
            const timeout = setTimeout(() => {
                setIsDeleting(false)
            }, 1000)
            return () => clearTimeout(timeout)
        }
    }, [currentIndex, content, isDeleting])

    return (
        <h1 className="text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-semibold text-black-1000 tracking-[-1.44px] leading-tight">
            <span className="block mb-2">Ready to get your Law Firm</span>
            <span className="inline-block">
                {displayText}
                <span className="animate-blink animate-pulse">|</span>
            </span>
        </h1>
    )
}

export default TypingAnimation