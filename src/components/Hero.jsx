import React from "react";
import RecommendedSection from "./RecommendedSection";
import FrequentlyUsedServices from "./FrequentlyUsedServices";
import NoticesAndAdvisories from "./NoticesAndAdvisories";
import Footer from "./Footer";
import FlightTabs from "./BookingTab";
const Hero = () => {
  const cardData = [
    {
      title: "Manage Bookings",
      img: "https://www.jal.co.jp/jp/en/commonY20/img_sites/icon_reservation_rd.svg",
    },
    {
      title: "Boarding / Check-in",
      img: "https://www.jal.co.jp/jp/en/commonY20/img_sites/icon_boarding_rd.svg",
    },
    {
      title: "Flight Status",
      img: "https://www.jal.co.jp/jp/en/commonY20/img_sites/icon_checkflight_rd.svg",
    },
    {
      title: "Receipts / Boarding Certificates",
      img: "https://www.jal.co.jp/jp/en/commonY20/img_sites/icon_receipt_rd.svg",
    },
  ];

  return (
    <>
      <section className="relative">
        {/* 1. Full background image + text */}
        <div
          className="h-[278px] bg-cover bg-center border border-black flex items-center justify-center text-white"
          style={{
            backgroundImage:
              "url('https://www.jal.co.jp/jp/en/commonY20/img_sites/common/selfrestraint_240809m.jpg')",
          }}
        >
          <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
            Fly into tomorrow.
          </h1>
        </div>

        {/* 3. Overlapping Booking Box */}
        <FlightTabs />
      </section>

      {/* 2. Cards Section */}
      <div className="bg-white z-10 pt-[10px] pb-12 mt-[25%]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {cardData.map(({ title, img }) => (
            <div
              key={title}
              className="bg-white mt-10 border rounded-none shadow hover:shadow-md transition p-6 text-center cursor-pointer"
            >
              <img src={img} alt={title} className="mx-auto mb-4 w-12 h-12" />
              <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
            </div>
          ))}
        </div>
      </div>

      <RecommendedSection />
      <FrequentlyUsedServices />
      <div className="mt-4">
        <NoticesAndAdvisories />
      </div>
      <div className="mt-4">
        <Footer />
      </div>
    </>
  );
};

export default Hero;
