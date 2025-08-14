import React, { useState } from "react";

const NoticesAndAdvisories = () => {
  const faqs = [
    "Inquiries Regarding Incorrect Translations and Summaries of Email Services",
    "(JAL Mileage Bank) After July 4, 2024, passwords with only 6 digits are no longer allowed.",
    "Beware of suspicious e-mails and fake websites purporting to be from the JAL Group",
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-center text-lg font-medium mb-6">
          Notices and Advisories
        </h2>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border-b border-gray-200 pb-2 cursor-pointer"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <div className="flex justify-between items-center text-sm text-gray-800 hover:text-red-600">
                <span>{faq}</span>
                <span className="text-red-600">&gt;</span>
              </div>
              {openIndex === idx && (
                <div className="mt-2 text-xs text-gray-500">
                  This is placeholder text for details about this notice.
                </div>
              )}
            </div>
          ))}
        </div>

        {/* See More Button (outlined) */}
        <div className="text-center mt-6">
          <button className="px-5 py-2 border border-red-600 text-red-600 text-sm rounded-full hover:bg-red-50">
            See more
          </button>
        </div>

        {/* Image + Overlapping Info Box */}
        <div className="mt-10 relative">
          <div className="relative mx-auto max-w-4xl md:pb-20">
            {/* Main image */}
            <img
              src="https://www.jal.co.jp/jp/ja/commonY20/img_sites/bg_omotenashi.jpg"
              alt="Flight Attendant"
              className="w-full rounded-md shadow object-cover"
            />

            {/* Info box: static on mobile, overlaid from md+ */}
            <div
              className="
                bg-[#1a2b4c] text-white p-6 rounded-md shadow-xl
                w-full md:w-[420px] lg:w-[460px]
                mt-6 md:mt-0
                md:absolute md:-right-10 lg:-right-14 
                z-10 
                min-h-[260px] bottom-[-8%]
              "
            >
              <h3 className="font-semibold text-lg leading-snug mb-2">
                Committed to the Highest
                <br className="hidden md:block" />
                Standards of Service
              </h3>
              <p className="text-sm leading-relaxed">
                JAL is committed to providing service that meets our customers’
                highest expectations. With safety as our number one priority, we
                strive to deliver the best in comfort, convenience, and on-time
                performance so that customers can enjoy a satisfying, worry-free
                travel experience.
              </p>
            </div>
          </div>

          {/* Award icons & captions (sit beneath image, left-aligned) */}
          <div className="mt-6 flex items-start gap-10 absolute bottom-0 left-[25%]">
            <div className="text-center">
              <img
                src="https://www.jal.co.jp/jp/en/commonY20/img_sites/icon_world_class_241127.png"
                alt="Skytrax Award"
                className="mx-auto w-9 h-9"
              />

              <p className="text-[11px] leading-snug mt-1">
                The first APEX “WORLD
                <br /> CLASS” Airline in Japan
              </p>
            </div>
            <div className="text-center">
              <img
                src="https://www.jal.co.jp/jp/en/commonY20/img_sites/icon_5star_240619.png"
                alt="APEX Award"
                className="mx-auto w-9 h-9"
              />
              <p className="text-[11px] leading-snug mt-1">
                SKYTRAX
                <br /> 5-star Airline
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticesAndAdvisories;
