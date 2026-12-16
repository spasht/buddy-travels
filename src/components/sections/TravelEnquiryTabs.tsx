import React from 'react';
import { Globe2, Stamp, Plane, Building2, Ship } from 'lucide-react';

export type EnquiryTabId = 'holidays' | 'visa' | 'flights' | 'hotels' | 'cruises';

export interface EnquiryTabOption {
  id: EnquiryTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const ENQUIRY_TABS: EnquiryTabOption[] = [
  { id: 'holidays', label: 'Holidays', icon: Globe2 },
  { id: 'visa', label: 'Visa', icon: Stamp },
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'hotels', label: 'Hotels', icon: Building2 },
  { id: 'cruises', label: 'Cruises', icon: Ship },
];

interface TravelEnquiryTabsProps {
  activeTab: EnquiryTabId;
  onSelect: (tab: EnquiryTabId) => void;
}

export const TravelEnquiryTabs: React.FC<TravelEnquiryTabsProps> = ({
  activeTab,
  onSelect,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Travel enquiry category"
      className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-skyblue/60 p-2 sm:gap-2 sm:px-6 sm:pt-4 sm:pb-0"
    >
      {ENQUIRY_TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`enquiry-tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`enquiry-panel-${tab.id}`}
            onClick={() => onSelect(tab.id)}
            className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg sm:rounded-t-xl sm:rounded-b-none px-3.5 py-2.5 text-xs font-bold transition-all sm:px-5 sm:py-3 sm:text-sm ${
              isActive
                ? 'bg-white text-ocean shadow-sm sm:border-t-2 sm:border-t-sunset sm:shadow-none'
                : 'text-ink/75 hover:bg-white/60 hover:text-navy'
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${
                isActive ? 'text-sunset-600' : 'text-ocean/70'
              }`}
            />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
