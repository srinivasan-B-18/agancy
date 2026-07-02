"use client"; 
import Image from "next/image"; 
import bg from "@/assets/images/banner-fout-bg.png"; 
import Title from "@/common/Title"; 
import shape_1 from "@/assets/images/banner-four-arrow.png" 
import banner from "@/assets/images/banner-four-image.png"; 
import btn_img from "@/assets/images/banner-four-text-btn.png"; 
import btn_text from "@/assets/images/banner-four-text-btn-arry.png" 
import star from "@/assets/images/star.png" 
import { motion } from "framer-motion";

const slider1 = [ "UI/UX DESIGN", "WEB DEVELOPMENT", "MARKETING", "GRAPHIC DESIGN", "CONTENT WRITING", "BRANDING", "UI/UX DESIGN", "WEB DEVELOPMENT", "MARKETING", "GRAPHIC DESIGN", "CONTENT WRITING", "BRANDING" ]

const Header = () => {
  return (
    <section className="pb-16 overflow-hidden">
  <div className="relative text-white">

    <div className="absolute inset-0 -z-10">
      <Image
        src={bg}
        alt="banner"
        fill
        className="object-cover"
        priority
      />
    </div>

    <div className="absolute right-0 top-0 md:-top-10 w-32 md:w-auto">
      <Image src={shape_1} alt="shape1" />
    </div>

    <div className="flex flex-col gap-6 
                    px-6 sm:px-10 md:px-20 
                    pt-20 md:pt-32">

      <Title
        text="Unleash Creativity, Inspire Possibilities"
        color="white"
      />

      <h1 className="uppercase font-bold tracking-widest
                     text-3xl sm:text-4xl md:text-6xl lg:text-7xl">
        More Than Just A Creative Agency
      </h1>

      <p className="max-w-full md:max-w-xl 
                    text-sm sm:text-base md:text-lg
                    text-gray-200">
        Welcome to AgenShark, where creativity meets strategy to redefine possibilities. We are a passionate team of designers and strategists.
      </p>
    </div>

    <div className="relative mt-16 px-6 md:px-20">
      <Image
        src={banner}
        alt="banner"
        className="mx-auto w-full max-w-4xl"
      />

      <div className="absolute 
                      top-4 right-4 
                      md:-top-10 md:right-70">

        <div className="relative w-24 md:w-auto">
          <motion.img
            animate={{ rotate: 360 }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            src={btn_img.src}
            alt="btn"
          />
          <Image
            src={btn_text}
            alt="btn_text"
            className="absolute inset-0 m-auto w-10 md:w-auto"
          />
        </div>

      </div>
    </div>

    <div className="relative -mt-10">

      <div className="bg-white rotate-[-3deg] shadow md:rotate-[-5deg]">
        <motion.div
          className="flex gap-8 md:gap-20 whitespace-nowrap py-3 md:py-5"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
        >
          {[...slider1, ...slider1].map((text, i) => (
            <div
              key={i}
              className="flex items-center gap-2 md:gap-4 
                         text-sm sm:text-base md:text-2xl 
                         font-bold text-black"
            >
              <Image src={star} alt="star" className="w-4 md:w-7" />
              {text}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="bg-purple-600 rotate-[2deg] md:rotate-[3deg] -mt-6 md:-mt-10">
        <motion.div
          className="flex gap-8 md:gap-20 whitespace-nowrap py-3 md:py-5"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
        >
          {[...slider1, ...slider1].map((text, i) => (
            <div
              key={i}
              className="flex items-center gap-2 md:gap-4 
                         text-sm sm:text-base md:text-2xl 
                         font-bold text-white"
            >
              <Image src={star} alt="star" className="w-4 md:w-7" />
              {text}
              </div>
          ))}
        </motion.div>
      </div>

    </div>

  </div>
</section>

  )
}

export default Header