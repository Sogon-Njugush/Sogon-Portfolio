import SectionHeading from '@/components/Helper/SectionHeading'
import React from 'react'

const About = () => {
  return (
    <div className='pt-16 pb-16 bg-[#050709]'>
        {/* section heading  */}
        <SectionHeading>about me</SectionHeading>
        <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-20'>
            {/* text content */}
            <div></div>
            <div></div>
        </div>
    </div>
  )
}

export default About