// "use client";
// import FormField from "../components/FormField";

// const MONTHS = [
//   "January", "February", "March", "April", "May", "June",
//   "July", "August", "September", "October", "November", "December"
// ];

// const YEARS = Array.from({ length: 30 }, (_, i) => (new Date().getFullYear() - i).toString());

// const DateRangeSelector = ({ 
//   startMonth, 
//   startYear, 
//   endMonth, 
//   endYear, 
//   currentlyWorking, 
//   onDateChange, 
//   workingText = "I am currently working here" 
// }) => {
//   return (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <FormField label="Start Month">
//           <select
//             value={startMonth}
//             onChange={(e) => onDateChange('startMonth', e.target.value)}
//             className="w-full rounded-[15px] px-3 py-3.5 bg-[#333A44] text-white text-[15px] focus:outline-none focus:ring-1 focus:ring-gray-300"
//           >
//             <option value="">Select Month</option>
//             {MONTHS.map(month => (
//               <option key={month} value={month}>{month}</option>
//             ))}
//           </select>
//         </FormField>
        
//         <FormField label="Start Year">
//           <select
//             value={startYear}
//             onChange={(e) => onDateChange('startYear', e.target.value)}
//             className="w-full rounded-[15px] px-3 py-3.5 bg-[#333A44] text-white text-[15px] focus:outline-none focus:ring-1 focus:ring-gray-300"
//           >
//             <option value="">Select Year</option>
//             {YEARS.map(year => (
//               <option key={year} value={year}>{year}</option>
//             ))}
//           </select>
//         </FormField>
//       </div>

//       <div className="grid grid-cols-2 gap-4">
//         <FormField label="End Month">
//           <select
//             value={endMonth}
//             onChange={(e) => onDateChange('endMonth', e.target.value)}
//             disabled={currentlyWorking}
//             className="w-full rounded-[15px] px-3 py-3.5 bg-[#333A44] text-white text-[15px] focus:outline-none focus:ring-1 focus:ring-gray-300 disabled:opacity-50"
//           >
//             <option value="">Select Month</option>
//             {MONTHS.map(month => (
//               <option key={month} value={month}>{month}</option>
//             ))}
//             <option value="Present">Present</option>
//           </select>
//         </FormField>
        
//         <FormField label="End Year">
//           <select
//             value={endYear}
//             onChange={(e) => onDateChange('endYear', e.target.value)}
//             disabled={currentlyWorking}
//             className="w-full rounded-[15px] px-3 py-3.5 bg-[#333A44] text-white text-[15px] focus:outline-none focus:ring-1 focus:ring-gray-300 disabled:opacity-50"
//           >
//             <option value="">Select Year</option>
//             {YEARS.map(year => (
//               <option key={year} value={year}>{year}</option>
//             ))}
//             <option value="Present">Present</option>
//           </select>
//         </FormField>
//       </div>

//       <div className="flex items-center gap-2">
//         <input
//           type="checkbox"
//           checked={currentlyWorking}
//           onChange={(e) => onDateChange('currentlyWorking', e.target.checked)}
//           className="rounded"
//           id="currently-working"
//         />
//         <label htmlFor="currently-working" className="text-sm text-gray-300 cursor-pointer">
//           {workingText}
//         </label>
//       </div>
//     </div>
//   );
// };

// export default DateRangeSelector;

"use client";
// import FormField from "../components/FormField";
import MonthYearSelect from "../components/MonthYearSelect"; // ✅ import your reusable component

const DateRangeSelector = ({ 
  startMonth, 
  startYear, 
  endMonth, 
  endYear, 
  currentlyWorking, 
  onDateChange, 
  workingText = "I am currently working here" 
}) => {
  const handleStartChange = ({ type, value }) => {
    if (type === "month") onDateChange("startMonth", value);
    if (type === "year") onDateChange("startYear", value);
  };

  const handleEndChange = ({ type, value }) => {
    if (type === "month") onDateChange("endMonth", value);
    if (type === "year") onDateChange("endYear", value);
  };

  return (
    <div className="space-y-5">
      {/* ✅ START DATE */}
      <MonthYearSelect
        label="Start Date"
        value={{ month: startMonth, year: startYear }}
        onChange={handleStartChange}
        startYear={1980}
        endYear={new Date().getFullYear() + 2}
      />

      {/* ✅ END DATE */}
      <div className={`${currentlyWorking ? "opacity-60 pointer-events-none" : ""}`}>
        <MonthYearSelect
          label="End Date"
          value={{ month: endMonth, year: endYear }}
          onChange={handleEndChange}
          startYear={1980}
          endYear={new Date().getFullYear() + 2}
        />
      </div>

      {/* ✅ CURRENTLY WORKING CHECKBOX */}
      <div className="flex items-center gap-2 mt-2">
        <input
          type="checkbox"
          id="currently-working"
          checked={currentlyWorking}
          onChange={(e) => onDateChange("currentlyWorking", e.target.checked)}
          className="rounded accent-indigo-500"
        />
        <label htmlFor="currently-working" className="text-sm text-gray-300 cursor-pointer">
          {workingText}
        </label>
      </div>
    </div>
  );
};

export default DateRangeSelector;
