"use client"
import Title from '@/common/Title'
import icon1 from "@/assets/images/icons1.png"
import icon4 from "@/assets/images/icons4.png"
import icon2 from "@/assets/images/icons2.png"
import icon3 from "@/assets/images/icons3.png"
import brand1 from "@/assets/images/brand-two-image1.png"
import brand2 from "@/assets/images/brand-two-image2.png"
import brand3 from "@/assets/images/brand-two-image3.png"
import brand4 from "@/assets/images/brand-two-image4.png"
import brand5 from "@/assets/images/brand-two-image5.png"
import brand6 from "@/assets/images/brand-two-image6.png"
import { motion } from "framer-motion";

import Image from 'next/image'

const brand = [brand1,brand2,brand3,brand4,brand5,brand6,brand1,brand2,brand3,brand4,brand5,brand6]

const aboutData = [
    {
        id:1,
        title:"Projects Completed",
        count:"880+",
        icon:icon1,
        des:"We've brought to life all over 500+ digital projects."
    },
    {
        id:2,
        title:"Satisfied Clients",
        count:"66+",
         icon:icon2,
        des:"Our digital solutions have resonated with over 100,000 clients."
    },
    {
        id:3,
        title:"Years of Expertise",
        count:"12+",
         icon:icon3,
        des:"We've honed our skills to perfection, staying ahead of industry trends."
    },
    {
        id:4,
        title:"Dynamic Team Members",
        count:"44+",
         icon:icon4,
        des:"Our team is a powerhouse of creativity, boasting 60+ individuals."
    }
]


const Aboutus = () => {
  return (
    <div className='p-10'>
        <div className='flex flex-col gap-6'>
            <div className='flex flex-col gap-6'>
                <Title text='About us' color='black'/>
                <h1 className='text-6xl font-bold capitalize'>We Strive to Innovative</h1>
                <p className='text-sm capitalize w-1/2 font-bold'>Solid Strategy aligned with business needs and robust data analysis are fundamental ingredients to extract actionable insights.</p>
            </div>
            <div>
              <div className='border-y border-gray-300 py-20 grid grid-cols-2 gap-10'>
                {
                  aboutData.map((data,i) => {
                    return(
                      <div key={i} className='p-8 uppercase font-semibold flex flex-col gap-6'>
                        <h1 className='text-xl'>/ {data.title}</h1>
                        <div className='flex items-center justify-between'>
                          <h3 className='text-3xl'>{data.count}</h3>
                          <Image src={data.icon} alt={data.title}/>
                        </div>
                        <p className='text-gray-500 text-sm'>{data.des}</p>
                      </div>
                    )
                  })
                }
              </div>
            </div>
            <div className="overflow-hidden w-full">
              <motion.div
                className="flex gap-16 whitespace-nowrap py-6"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ width: "max-content" }}
              >
                {[...brand, ...brand].map((data, i) => (
                  <div key={i} className="flex items-center justify-center">
                    <Image
                      src={data}
                      alt="logo"
                      width={160}
                      height={160}
                      className="object-contain"
                    />
                  </div>
                ))}
              </motion.div>
          </div>
        </div>
    </div>
  )
}

export default Aboutus