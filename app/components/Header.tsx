'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import LanguageSelector from './LanguageSelector'

function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header className={`fixed top-[20px] left-0 w-full z-50 px-2 lg:px-0 `}>
            <nav className={`max-w-[1320px] w-full transition-all relative duration-300 px-4 sm:px-5 mx-auto py-3 rounded-full ${isScrolled ? 'bg-white backdrop-blur-2xl' : 'bg-transparent'}`}>
                <div className='flex items-center justify-between'>
                    <Link href="/#hero-sec" className='transition-all duration-300 hover:opacity-70'>
                        <img src="/images/logo.svg" alt="Logo" className="w-[120px] sm:w-auto" />
                    </Link>
                    
                    {/* Desktop Menu */}
                    <ul className='hidden lg:flex items-center gap-8'>
                        <li>
                            <Link href="/#hero-sec" className='text-sm transition-all duration-300 hover:opacity-70 font-semibold text-black-1000'>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/#service-sec" className='text-sm transition-all duration-300 hover:opacity-70 font-semibold text-black-1000'>
                                Service
                            </Link>
                        </li>
                        <li>
                            <Link href="/#why-sec" className='text-sm transition-all duration-300 hover:opacity-70 font-semibold text-black-1000'>
                                Why us
                            </Link>
                        </li>
                        <li>
                            <Link href="/#tech-sec" className='text-sm transition-all duration-300 hover:opacity-70 font-semibold text-black-1000'>
                                Get your tech-score
                            </Link>
                        </li>
                    </ul>

                    <button 
                        className='lg:hidden p-2'
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <img 
                            src={isMobileMenuOpen ? "/images/close-icon.svg" : "/images/menu-icon.svg"} 
                            alt={isMobileMenuOpen ? "Close Menu" : "Open Menu"} 
                            className="w-6 h-6"
                        />
                    </button>

                    <div className='hidden lg:flex items-center gap-7'>
                        <LanguageSelector />
                        <Link 
                            href="/#contact-sec" 
                            className='text-base transition-all duration-300 hover:bg-black-1000 hover:text-white font-bold rounded-full text-black-1000 leading-[140%] tracking-[-0.32px] inline-block py-[13px] px-8 border border-black-1000'
                        >
                            Contact us
                        </Link>
                    </div>
                </div>

                {isMobileMenuOpen && (
                    <div className='lg:hidden mt-4 absolute left-0 z-40 w-full bg-white rounded-2xl p-4 shadow-lg'>
                        <ul className='space-y-4'>
                            <li>
                                <Link 
                                    href="/#hero-sec" 
                                    className='text-sm font-semibold text-black-1000 block py-2'
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    href="/#service-sec" 
                                    className='text-sm font-semibold text-black-1000 block py-2'
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Service
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    href="/#why-sec" 
                                    className='text-sm font-semibold text-black-1000 block py-2'
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Why us
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    href="/#tech-sec" 
                                    className='text-sm font-semibold text-black-1000 block py-2'
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Get your tech-score
                                </Link>
                            </li>
                            <li className='pt-2 border-t border-gray-200'>
                                <div className='flex items-center justify-between'>
                                    <LanguageSelector />
                                    <Link 
                                        href="/#contact-sec" 
                                        className='text-sm font-bold text-black-1000 border border-black-1000 rounded-full px-4 py-2'
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        Contact us
                                    </Link>
                                </div>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Header