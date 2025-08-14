import React, { useState } from "react";

const FrequentlyUsedServices = () => {
  const tabs = [
    {
      name: "Domestic",
      services: [
        { title: "Inflight service", link: "#" },
        { title: "Lounge service", link: "#" },
        { title: "Baggage", link: "#" },
      ],
    },
    {
      name: "International",
      services: [
        { title: "Inflight service", link: "#" },
        { title: "Special assistance", link: "#" },
        { title: "Baggage", link: "#" },
      ],
    },
    {
      name: "Mileage",
      services: [
        { title: "Mileage guide", link: "#" },
        { title: "Redeem miles", link: "#" },
        { title: "JAL Mileage Bank", link: "#" },
      ],
    },
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-center text-lg font-medium mb-6">
          Frequently used services
        </h2>

        {/* Tabs */}
        <div className="flex justify-center mb-6 border rounded overflow-hidden shadow-sm">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-2 text-sm font-medium border-r last:border-r-0 transition ${
                activeTab === idx
                  ? "bg-red-600 text-white"
                  : "bg-white hover:bg-gray-100 text-gray-800"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Services */}
        <div className="grid grid-cols-2 gap-6">
          {tabs[activeTab].services.map((service, i) => (
            <a
              key={i}
              href={service.link}
              className="flex justify-between items-center border-b border-gray-200 pb-1 text-sm text-gray-700 hover:text-red-600"
            >
              {service.title}
              <span className="text-red-600">&gt;</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FrequentlyUsedServices;
