// "use client";
// import React, { ReactNode, useState } from "react";

// const Tabs = () => {
//   enum NavTabs {
//     home = "Home",
//     about = "About",
//     contact = "Contact Us",
//   }

//   interface TabProps {
//     name: NavTabs;
//   }

//   interface ContentProps {
//     children: ReactNode;
//   }
//   const [activeTab, setActiveTab] = useState(NavTabs.home);

//   const Tab = (props: TabProps) => (
//     <button
//       className={activeTab === props.name ? "active" : ""}
//       onClick={() => setActiveTab(props.name)}
//     >
//       {props.name}
//     </button>
//   );

//   const Content = (props: ContentProps) => {
//     const children = props.children;
//     return <div>{children}</div>;
//   };

//   return (
//     <div>
//       <nav>
//         <Tab name={NavTabs.home} />
//         <Tab name={NavTabs.about} />
//         <Tab name={NavTabs.contact} />
//       </nav>

//       <main>
//         {activeTab === NavTabs.home && <h1>{NavTabs.home}</h1>}
//         {activeTab === NavTabs.about && <h1>{NavTabs.about}</h1>}
//         {activeTab === NavTabs.contact && <h1>{NavTabs.contact}</h1>}
//       </main>
//     </div>
//   );
// };

// export default Tabs;

"use client";

import React, { useState } from "react";

const Tabs = () => {
  enum TabType {
    home = "Home",
    about = "About Us",
    contact = "Contact Us",
  }
  const [activeTab, setActiveTab] = useState(TabType.home);

  interface TabProps {
    children: TabType;
  }

  const Tab = (props: TabProps) => (
    <button
      className={activeTab === props.children ? "active" : ""}
      onClick={() => setActiveTab(props.children)}
    >
      {props.children}
    </button>
  );

  return (
    <>
      <nav>
        <Tab>{TabType.home}</Tab>
        <Tab>{TabType.about}</Tab>
        <Tab>{TabType.contact}</Tab>
      </nav>
      <main>
        {activeTab === TabType.home && (
          <>
            <h1>{TabType.home}</h1>
          </>
        )}
        {activeTab === TabType.about && (
          <>
            <h1>{TabType.about}</h1>
          </>
        )}
        {activeTab === TabType.contact && (
          <>
            <h1>{TabType.contact}</h1>
          </>
        )}
      </main>
    </>
  );
};

export default Tabs;
