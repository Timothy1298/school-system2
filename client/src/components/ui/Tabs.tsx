import { useState, ReactNode } from "react";
import { cn } from "../../lib/helpers.ts";

interface TabItem {
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
}

export default function Tabs({ tabs }: TabsProps) {
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* Tab Headers */}
      <div className="flex border-b border-gray-700">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={cn(
              "px-4 py-3 text-sm font-medium -mb-px border-b-2 transition-colors",
              active === idx
                ? "border-indigo-500 text-indigo-500"
                : "border-transparent text-gray-400 hover:text-indigo-500 hover:border-indigo-500/20"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="pt-6">{tabs[active].content}</div>
    </div>
  );
}