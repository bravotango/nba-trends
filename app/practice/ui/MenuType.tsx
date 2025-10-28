"use client";
import React, { useState } from "react";

export type MenuTitle = "Home" | "About Us" | "Contact Us";

export interface Tab {
  key: string;
  title: MenuTitle;
  content: React.ReactNode;
}

export const tabs: Tab[] = [
  { key: "home", title: "Home", content: <h1>Home</h1> },
  { key: "about", title: "About Us", content: <h1>About Us</h1> },
  { key: "content", title: "Contact Us", content: <h1>Contact Us</h1> },
];

export const Menu = () => {
  const [activeKey, setActiveKey] = useState(tabs[0].key);

  return (
    <>
      <nav>
        {tabs.map(({ key, title }) => {
          return (
            <button
              onClick={() => setActiveKey(key)}
              className={activeKey === key ? "active" : ""}
              key={key}
            >
              {title}
            </button>
          );
        })}
      </nav>
      <main>{tabs.find(({ key }) => key === activeKey)?.content}</main>
    </>
  );
};

export default Menu;
