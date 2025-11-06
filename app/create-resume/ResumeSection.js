"use client";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const ResumeSection = ({ title, isCollapsed, onToggle, children }) => {
  return (
    <div className="mb-6 border border-gray-700 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 bg-[#050a10] hover:bg-[#03060b] transition-colors flex justify-between items-center"
      >
        <span className="font-semibold text-white">{title}</span>
        {isCollapsed ? (
          <FiChevronDown className="text-gray-400" />
        ) : (
          <FiChevronUp className="text-gray-400" />
        )}
      </button>
      {!isCollapsed && (
        <div className="p-4 bg-[#10151B]">
          {children}
        </div>
      )}
    </div>
  );
};

export default ResumeSection;
