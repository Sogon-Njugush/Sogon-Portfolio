"use client"
import { navLinks } from '@/constant/constant'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { HiBars3BottomRight } from 'react-icons/hi2'


//define props type
type Props = {
    openNav: () => void
}

const Navbar = ({openNav}: Props) => {
 
    const [navBg,setNavBg] = useState(false)
    //change navbar background on scroll
    useEffect(() => {
        const handler = () => { 
            if(window.scrollY >= 90){
                setNavBg(true)
            }
            if(window.scrollY < 90){
                setNavBg(false)
            }   
        };

        window.addEventListener('scroll', handler);
        return () => {
            window.removeEventListener('scroll', handler);
        };
    }, [])

  return (
    <div className={`fixed ${navBg ? 'bg-[#240b39]' : 'fixed'} transition-all duration-200 h-[10vh] z-[10] w-full`}>
        <div className='flex items-center h-full justify-between w-[95%] sm:w-[90%] xl:w-[80%] mx-auto'>
            {/* logo */}
            <Image src="/images/logo.png" alt="logo" width={150} height={150} className='ml-[-1.5rem] sm:ml-0'/>

            <div className='flex items-center space-x-10'>
                {/* navlinks */}
                <div className='hidden lg:flex items-center space-x-8 '>
                {navLinks.map((link) => {
                    return (
                    <Link key={link.id} href={link.url}>
                        <p className='nav__link'>{link.title}</p>
                    </Link>
                )})}
                </div>
                {/* login button */}
                <div className='flex items-center space-x-4'>
                    <button className='md:px-10 md:py-3 px-8 py-3 text-blue-800 font-semibold sm:text-base text-sm bg-white rounded-lg shadow-md hover:bg-gray-200 transition-all duration-200'>
                    Hire Me
                    </button>
                    <HiBars3BottomRight onClick={openNav} className='w-8 h-8 cursor-pointer text-white lg:hidden'/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar