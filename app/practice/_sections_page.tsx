"use client";
import React, { useState } from "react";

const TabMenu = () => {
  interface Tab {
    key: string;
    title: string;
    content: React.ReactNode;
  }

  const tabs: Tab[] = [
    { key: "home", title: "Home", content: <h1>Home</h1> },
    { key: "contact", title: "Contact Us", content: <h1>Contact Us</h1> },
    { key: "about", title: "About Us", content: <h1>About Us</h1> },
  ];

  const [activeKey, setActiveKey] = useState(tabs[0].key);

  return (
    <>
      <nav>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={activeKey === tab.key ? "active" : ""}
            onClick={() => setActiveKey(tab.key)}
          >
            {tab.title}
          </button>
        ))}
      </nav>

      <div className="tab-content">
        {tabs.map((tab) => (
          <section
            key={tab.key}
            className={`tab-panel ${activeKey === tab.key ? "active" : ""}`}
          >
            {tab.content}
          </section>
        ))}
      </div>
    </>
  );
};

export default TabMenu;
