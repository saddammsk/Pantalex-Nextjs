import React from 'react'
import Link from 'next/link'

function Footer() {
    return (
        <footer className='bg-black-1300'>
            <div className='max-w-[1320px] pb-[50px] sm:pb-[60px] md:pb-[73px] px-4 sm:px-5 mx-auto'>
                <div className='flex flex-col lg:flex-row gap-8 sm:gap-12 md:gap-16 pt-8 sm:pt-10 md:pt-12 border-t border-gray-1600'>
                    <div className='w-full lg:w-1/2'>
                        <img src="/images/footer-logo.svg" alt="" className="w-[120px] sm:w-auto" />
                        <p className='text-sm sm:text-base leading-6 max-w-[534px] text-gray-1500 mt-4 sm:mt-6 md:mt-[26px] mb-6 sm:mb-8 md:mb-[38px]'>
                            Pantalex combines legal precision with cutting-edge technology to help law firms modernize workflows, build future-ready teams, and stay compliant – through strategic advisory, smart implementation, and targeted training.
                        </p>
                        <Link href="#"><img src="/images/linkdin.svg" className="inline-block" alt="LinkedIn" /></Link>
                    </div>
                    
                    <div className='w-full lg:w-1/2'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10'>
                            <div>
                                <h5 className='text-base sm:text-lg font-semibold text-gray-1200 mb-4 sm:mb-6 md:mb-[38px]'>Navigation</h5>
                                <ul className='space-y-2 sm:space-y-3'>
                                    <li><Link href="/#hero-sec" className='text-sm hover:underline hover:text-white text-gray-1500 block'>Home</Link></li>
                                    <li><Link href="/#service-sec" className='text-sm hover:underline hover:text-white text-gray-1500 block'>Service</Link></li>
                                    <li><Link href="/#why-sec" className='text-sm hover:underline hover:text-white text-gray-1500 block'>Why Us</Link></li>
                                    <li><Link href="/#contact-sec" className='text-sm hover:underline hover:text-white text-gray-1500 block'>Contact</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className='text-base sm:text-lg font-semibold text-gray-1200 mb-4 sm:mb-6 md:mb-[38px]'>Licence</h5>
                                <ul className='space-y-2 sm:space-y-3'>
                                    <li><Link href="#" className='text-sm hover:underline hover:text-white text-gray-1500 block'>Privacy Policy</Link></li>
                                    <li><Link href="#" className='text-sm hover:underline hover:text-white text-gray-1500 block'>Copyright</Link></li>
                                </ul>
                            </div>
                            <div className='sm:col-span-2 lg:col-span-1'>
                                <h5 className='text-base sm:text-lg font-semibold text-gray-1200 mb-4 sm:mb-6 md:mb-[38px]'>Contact</h5>
                                <ul className='space-y-3 sm:space-y-4'>
                                    <li>
                                        <Link href="tel:+41432295284" className='text-sm text-gray-1500 flex items-center gap-2'>
                                            <img src="/images/phone-icon.svg" alt="Phone" className="w-4 sm:w-5" />
                                            +41 43 229 52 84
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="mailto:hello@pantalex.com" className='text-sm text-gray-1500 flex items-center gap-2'>
                                            <img src="/images/mail-icon.svg" alt="Email" className="w-4 sm:w-5" />
                                            hello@pantalex.com
                                        </Link>
                                    </li>
                                    <li>
                                        <p className='text-sm text-gray-1500 flex items-start gap-2'>
                                            <img src="/images/location.svg" alt="Location" className="w-4 sm:w-5 mt-1" />
                                            Bellerivestrasse 49<br />
                                            8008 Zürich<br />
                                            Switzerland
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='bg-gray-1700 text-center py-4 sm:py-6'>
                <h6 className='text-white text-xs sm:text-sm font-normal'>Copyright © 2025 Pantalex</h6>
            </div>
        </footer>
    )
}

export default Footer