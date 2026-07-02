import Title from '@/common/Title'
import img from "@/assets/images/process-image1.png"
import img2 from "@/assets/images/process-image2.png"
import Image from 'next/image'
const steps = [
  {
    id: "01",
    title: "Consultation",
    description:
      "We delve deep into understanding our client's aspirations, challenges, and unique requirements.",
    position: "left",
  },
  {
    id: "02",
    title: "Concept Generate",
    description:
      "With a thorough understanding of our client's needs, our next step involves the exciting process of concept generation.",
    position: "right",
  },
  {
    id: "03",
    title: "Execution",
    description:
      "Our skilled team employs cutting-edge technologies to the latest design principles to bring the chosen concept to life.",
    position: "left",
  },
  {
    id: "04",
    title: "Completion",
    description:
      "We meticulously review the final product, leaving no stone unturned to guarantee its functionality, and overall performance.",
    position: "right",
  },
]
const WorkProcess = () => {
  return (
    <div className='py-10'>
        <div className='flex flex-col gap-5 items-center justify-center  text-center'>
            <Title text='Our Work Process' color='black'/>
            <h1 className='text-2xl w-2/3'>We prioritize close collaboration with you at every step, ensuring personalized attention to your preferences,eliminating any worries about lack of investment or disappointments.</h1>
        </div>
        <div className='p-10 w-full h-full'>
            <div className='relative w-full h-full flex flex-col items-center justify-center'>
                <Image src={img2} alt='img1' className='hidden md:block absolute -z-1 top-10 w-[600px]'/>
                <Image src={img} alt='img' className='w-[400px]'/>
                <div className='w-full h-full'>
                    {
                        steps.map((data,i)=>{
                            return(
                                <div key={i} className={`md:absolute flex flex-col gap-2 font-bold 
                                    ${i === 0 ? 'top-8 left-10' : 
                                    i===1 ? "top-8 right-0" : i===2 ? "bottom-12 left-20" : i == 3 ? "right-15 bottom-12" :""
                                }`}>
                                    <h1 className='text-2xl'><span>{data.id} . </span>{data.title}</h1>
                                    <p className='text-sm w-[200px] text-gray-400'>{data.description}</p>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default WorkProcess