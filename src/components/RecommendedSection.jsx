import React from "react";
import { FiExternalLink, FiChevronRight } from "react-icons/fi";

const RecommendedSection = () => {
  const cards = [
    {
      category: "International Flights",
      text: "A350-1000 Operating on select routes between Japan and America/Europe!",
      img: "https://www.jal.co.jp/bannerY20/img_sites/inter/bnr_a350-1000_230927bi.jpg",
      icon: <FiChevronRight />,
    },
    {
      category: "Domestic Flights",
      text: "Find Domestic Flights and Book",
      img: "https://www.jal.co.jp/jp/en/bannerY20/img_sites/dom/en_limit_other_230303bi.jpg",
      icon: <FiExternalLink />,
    },
    {
      category: "International Flights",
      text: "Check information on various routes for international flights.",
      img: "https://www.jal.co.jp/jp/ja/bannerY20/img_sites/inter/network_201104bi.jpg",
      icon: <FiChevronRight />,
    },
    {
      category: "International Flights",
      text: "Customize your journey for greater comfort with optional services",
      img: "https://www.jal.co.jp/bannerY20/img_sites/inter/bnr_ancillary_240301bi.jpg",
      icon: <FiChevronRight />,
    },
  ];

  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-lg font-medium text-gray-800 mb-6">
          Recommended for You
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="relative rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer group"
              style={{ height: "220px" }}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${card.img})` }}
              ></div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

              {/* Category Badge */}
              <span className="absolute top-3 left-3 bg-white text-gray-800 text-xs font-medium px-3 py-1 rounded">
                {card.category}
              </span>

              {/* Text */}
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                <p className="text-sm font-medium pr-2">{card.text}</p>
                <span className="flex-shrink-0 text-lg">{card.icon}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecommendedSection;
