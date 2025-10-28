"use client";

import React, { useState } from "react";

const Menu = () => {
  enum TabType {
    home = "Home",
    contact = "Contact Us",
    about = "About Us",
  }

  interface TabProps {
    name: TabType;
  }

  const [activeTab, setActiveTab] = useState(TabType.home);

  const Tab = (props: TabProps) => {
    const { name } = props;
    return (
      <button
        className={name === activeTab ? "active" : ""}
        onClick={() => setActiveTab(name)}
      >
        {name}
      </button>
    );
  };

  return (
    <>
      <nav>
        <Tab name={TabType.home} />
        <Tab name={TabType.about} />
        <Tab name={TabType.contact} />
      </nav>
      <main>
        {activeTab === TabType.home && <h1>{TabType.home}</h1>}
        {activeTab === TabType.about && <h1>{TabType.about}</h1>}
        {activeTab === TabType.contact && <h1>{TabType.contact}</h1>}
      </main>
    </>
  );
};

export default Menu;
