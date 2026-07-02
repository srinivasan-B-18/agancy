"use client";

import { useState, useRef, useEffect } from "react";
import Title from "@/common/Title";
import product1 from "@/assets/images/service-four-image1.png";
import product2 from "@/assets/images/service-four-image2.png";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const Services = () => {
  const [openId, setOpenId] = useState<number | null>(1);
  const [width, setWidth] = useState(0);

  const sliderRef = useRef<HTMLDivElement>(null);

  const portfolio = [
    {
      id: 1,
      no: "01",
      title: "UI / UX Design",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      product: [
        {
          id: 11,
          title: "Skincare magic",
          des: "Create visual materials such as logos, branding materials.",
          image: product1,
        },
        {
          id: 12,
          title: "Brand identity",
          des: "Create visual materials such as logos, branding materials.",
          image: product2,
        },
      ],
    },
    {
      id: 2,
      no: "02",
      title: "Product Design",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      product: [
        {
          id: 21,
          title: "Ecommerce UI",
          des: "Create visual materials such as logos, branding materials.",
          image: product2,
        },
        {
          id: 22,
          title: "Dashboard UI",
          des: "Create visual materials such as logos, branding materials.",
          image: product2,
        },
        {
          id: 23,
          title: "Mobile App UI",
          des: "Create visual materials such as logos, branding materials.",
          image: product2,
        },
        {
          id: 24,
          title: "Landing Page",
          des: "Create visual materials such as logos, branding materials.",
          image: product2,
        },
      ],
    },
    {
      id: 3,
      no: "03",
      title: "Branding Identity",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      product: [
        {
          id: 31,
          title: "Marketing Kit",
          des: "Create visual materials such as logos, branding materials.",
          image: product1,
        },
        {
          id: 32,
          title: "Website UI",
          des: "Create visual materials such as logos, branding materials.",
          image: product2,
        },
      ],
    },
  ];

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  // calculate drag width when faq opens
  useEffect(() => {
    if (sliderRef.current) {
      setWidth(
        sliderRef.current.scrollWidth - sliderRef.current.offsetWidth
      );
    }
  }, [openId]);

  return (
    <div className="py-16 px-6 md:px-20">
      {/* Heading */}
      <div className="flex flex-col gap-5 justify-center items-center text-center mb-16">
        <Title text="Services and Portfolio" color="black" />
        <h1 className="text-4xl md:text-6xl font-bold">
          Our Services And Works
        </h1>
        <p className="max-w-2xl text-gray-600">
          Experience the transformation as we elevate your brand's online
          presence.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="space-y-6">
        {portfolio.map((data) => (
          <div key={data.id} className="border-b pb-6">
            {/* FAQ Header */}
            <div
              onClick={() => toggleFaq(data.id)}
              className="grid md:grid-cols-[100px_2fr_2fr_100px] gap-6 items-center cursor-pointer"
            >
              <div className="text-4xl md:text-6xl font-bold text-gray-300">
                {data.no}
              </div>

              <div className="text-2xl md:text-4xl font-bold uppercase">
                {data.title}
              </div>

              <div className="text-gray-600 hidden md:block">
                {data.des}
              </div>

              <motion.div
                animate={{ rotate: openId === data.id ? 45 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {openId === data.id ? <Minus /> : <Plus />}
              </motion.div>
            </div>

            {/* FAQ Content */}
            <AnimatePresence>
              {openId === data.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden mt-6"
                >
                  {/* Drag Slider */}
                  <motion.div
                    ref={sliderRef}
                    className="overflow-hidden cursor-grab active:cursor-grabbing"
                  >
                    <motion.div
                      drag="x"
                      dragConstraints={{ right: 0, left: -width }}
                      dragElastic={0.05}
                      className="flex gap-6"
                    >
                      {data.product.map((item) => (
                        <motion.div
                          key={item.id}
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: "spring", stiffness: 200 }}
                          className="min-w-[85%] sm:min-w-[60%] lg:min-w-[30%] bg-white rounded-xl shadow-lg overflow-hidden"
                        >
                          <Image
                            src={item.image}
                            alt={item.title}
                            className="w-full h-60 object-cover"
                          />

                          <div className="p-4 flex justify-between items-center">
                            <div>
                              <h1 className="text-lg font-semibold">
                                {item.title}
                              </h1>
                              <p className="text-xs text-gray-500 mt-2">
                                {item.des}
                              </p>
                            </div>

                            <button className="border-2 border-purple-600 text-purple-700 px-5 py-2 rounded-full text-sm uppercase">
                              View
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;