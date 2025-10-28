"use client";
import React, { useState } from "react";

const Menu = () => {
  type MenuTitle = "Home" | "About Us" | "Contact Us";

  interface MenuTab {
    key: string;
    title: MenuTitle;
    content: React.ReactNode;
  }

  const MenuTabs: MenuTab[] = [
    { key: "home", title: "Home", content: <h1>Home</h1> },
    { key: "about", title: "About Us", content: <h1>About Us</h1> },
    { key: "contact", title: "Contact Us", content: <h1>Contact Us</h1> },
  ];

  const [activeKey, setActiveKey] = useState(MenuTabs[0].key);

  return (
    <>
      <nav>
        {MenuTabs.map(({ key, title }) => (
          <button
            className={key === activeKey ? "active" : ""}
            onClick={() => setActiveKey(key)}
            key={key}
          >
            {title}
          </button>
        ))}
      </nav>

      <main>{MenuTabs.find(({ key }) => key === activeKey)?.content}</main>
    </>
  );
};

export default Menu;
