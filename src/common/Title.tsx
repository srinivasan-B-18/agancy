import React from 'react'
import shape from "@/assets/images/title-line-service.png";
import Image from 'next/image';
const Title = ({text,color} : { text : string,color:string}) => {
  return (
    <div className='flex items-center gap-1 capitalize font-semibold relative'>
      <div className={`w-2 h-2 bg-purple-500`} style={{color:color}}></div>
      {text}
      <Image src={shape} alt='shape' className='absolute -bottom-2 -z-1'/>
    </div>
  )
}

export default Title