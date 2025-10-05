import React, { useState } from "react";

type TabItem = {
  id: string;
  label: React.ReactNode; // can be text or include icons
  content: React.ReactNode;
};

interface BorderedTabsProps {
  tabs: TabItem[];
  defaultActive?: string;
}

const BorderedTabs: React.FC<BorderedTabsProps> = ({ tabs, defaultActive }) => {
  const [activeTab, setActiveTab] = useState(defaultActive ?? tabs[0]?.id);

  return (
    <div className="w-full mt-4">
      <div className="border-b border-gray-200 dark:border-neutral-700">
        <nav className="flex gap-x-1" role="tablist" aria-orientation="horizontal">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer inline-flex items-center gap-x-2 border-b-2 px-1 py-4 text-sm whitespace-nowrap focus:outline-hidden disabled:pointer-events-none disabled:opacity-50
                ${
                  activeTab === tab.id
                    ? "font-semibold border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-500"
                }`}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={tab.id}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-4">
        {tabs.map(
          (tab) =>
            activeTab === tab.id && (
              <div key={tab.id} id={tab.id} role="tabpanel">
                {tab.content}
              </div>
            )
        )}
      </div>
    </div>
  );
};

export default BorderedTabs;
