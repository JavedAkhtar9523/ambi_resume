
// import { useState } from "react";
// import { FiTrash2, FiEye, FiEyeOff, FiChevronDown, FiChevronUp } from "react-icons/fi";
// import { InputWithCount } from "../components/FormInput";
// import RichTextEditor from "./resume-building/RichTextEditor";
// import { validateUrl } from "../utils/validation";
// import MediaUpload from "../components/MediaUpload";
// const AwardAchivement = ({ award, onUpdate, onRemove, onToggleHidden, showErrors = false }) => {
//   // Set isOpen to false by default to keep cards closed initially
//   const [isOpen, setIsOpen] = useState(!award.name);
//   const [errors, setErrors] = useState({});

//   const handleFieldChange = (field, value) => {
//     onUpdate({ ...award, [field]: value });
//     // Clear error when user starts typing
//     if (errors[field]) {
//       setErrors(prev => ({ ...prev, [field]: "" }));
//     }
//   };

//   const handleDateChange = (field, value) => {
//     onUpdate({ ...award, [field]: value });
//   };

//   const handleBulletsChange = (bullets) => {
//     onUpdate({ ...award, bullets });
//   };

//   // Validate URL on blur
//   const handleUrlBlur = () => {
//     if (award.url && award.url.trim()) {
//       const urlError = validateUrl(award.url);
//       if (urlError) {
//         setErrors(prev => ({ ...prev, url: urlError }));
//       }
//     }
//   };

//   // ✅ Card-level validation
//   const validateCard = () => {
//     const cardErrors = {};
    
//     if (!award.name?.trim()) {
//       cardErrors.name = "award name is required";
//     }
    
//     if (award.url && award.url.trim()) {
//       const urlError = validateUrl(award.url);
//       if (urlError) {
//         cardErrors.url = urlError;
//       }
//     }
    
//    const handleFileChange = (file) => {
//     if (!file) return;
//     if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
//       setErrors((prev) => ({ ...prev, media: `File size must be under ${MAX_FILE_SIZE_MB}MB` }));
//       return;
//     }
//     if (!file.type.startsWith("image/")) {
//       setErrors((prev) => ({ ...prev, media: "Only image files are allowed." }));
//       return;
//     }
//     setFormData((p) => ({ ...p, media: file }));
//     setErrors((prev) => ({ ...prev, media: null }));
//   };y
//     if (!award.description?.trim()) {
//       cardErrors.description = "award description is required";
//     }

//     return cardErrors;
//   };

//   const cardErrors = validateCard();
//   const hasErrors = Object.keys(cardErrors).length > 0;

//   return (
//     <div
//       className={`relative rounded-2xl p-6 mb-6 border transition-all duration-200 ${
//         award.hidden
//           ? "opacity-50 border-[#3A3A3A]"
        
//           : "border-[#3A3A3A]"
//       } bg-[#070C11]`}
//     >
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4">
//         <div className="flex items-center gap-3">
//           <h4 className="font-semibold text-xl text-white">
//             {award.name || "Unnamed award"}
//           </h4>
        
//         </div>
//         <div className="flex gap-2 items-center">
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="text-gray-400 hover:text-indigo-400 transition p-2 rounded-lg"
//           >
//             {isOpen ? <FiChevronUp /> : <FiChevronDown />}
//           </button>
//           <button
//             onClick={onToggleHidden}
//             className={`p-2 rounded-lg ${
//               award.hidden ? "text-indigo-400" : "text-gray-400 hover:text-indigo-400"
//             }`}
//           >
//             {award.hidden ? <FiEye /> : <FiEyeOff />}
//           </button>
//           <button
//             onClick={onRemove}
//             className="text-gray-400 hover:text-red-400 p-2 rounded-lg"
//           >
//             <FiTrash2 />
//           </button>
//         </div>
//       </div>

//       {/* Collapsible Content */}
//       {isOpen && (
//         <div className="space-y-2 mt-4">
//           <InputWithCount
//             label="Award Name*"
//             value={award.name}
//             onChange={(value) => handleFieldChange("name", value)}
//             maxLength={100}
//             error={showErrors && cardErrors.name}
//           />

//           <InputWithCount
//             label="Issuer"
//             value={award.issuer}
//             onChange={(value) => handleFieldChange("issuer", value)}
//             maxLength={100}
//             error={showErrors && cardErrors.issuer}
//           />

//         <MediaUpload
//           label="Upload Award Certificate / Media (Optional)"
//           accept="image/*"
//           maxSizeMB={2}
//           initialFile={award.media}
//           onFileSelect={handleFileChange}
//         />
//           {/* <InputWithCount
//             label="Url"
//             value={award.url}
//             onChange={(value) => handleFieldChange("url", value)}
//             onBlur={handleUrlBlur}
//             maxLength={200}
//             placeholder="https://your-award.com"
//             error={ errors.url || (showErrors && cardErrors.url)}
//           /> */}

//           <div>
//             <label className="text-sm font-medium text-gray-200 mb-2 block">
//              Description
//             </label>
//             <RichTextEditor
//               value={award.description}
//               onChange={(value) => handleFieldChange("description", value)}
//               placeholder="Describe the award, your role, technologies used, challenges faced, and outcomes achieved..."
//               small
//             />
//             {showErrors && cardErrors.description && (
//               <p className="text-red-500 text-sm mt-1">{cardErrors.description}</p>
//             )}
//           </div>

//         </div>
//       )}
//     </div>
//   );
// };

// export default AwardAchivement;


// import { useState } from "react";
// import { FiTrash2, FiEye, FiEyeOff, FiChevronDown, FiChevronUp } from "react-icons/fi";
// import { InputWithCount } from "../components/FormInput";
// import RichTextEditor from "./resume-building/RichTextEditor";
// import MediaUpload from "../components/MediaUpload";
// import { validateUrl } from "../utils/validation";

// const AwardAchivement = ({ 
//   item, 
//   onUpdate, 
//   onRemove, 
//   onToggleHidden, 
//   showErrors = false, 
//   type = "award" // or "achievement"
// }) => {
//   const [isOpen, setIsOpen] = useState(!item.name);
//   const [errors, setErrors] = useState({});

//   const titleLabel = type === "award" ? "Award / Achievement Name*" : "Achievement Title*";
//   const issuerLabel = type === "award" ? "Issuer / Organization" : "Context / Organization";
//   const descPlaceholder =
//     type === "award"
//       ? "Describe the award, your role, and significance..."
//       : "Describe what you achieved, how, and the impact...";

//   const handleFieldChange = (field, value) => {
//     onUpdate({ ...item, [field]: value });
//     if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
//   };

//   const handleFileChange = (file) => {
//     if (!file) return;
//     if (!file.type.startsWith("image/")) {
//       setErrors((prev) => ({ ...prev, media: "Only image files are allowed." }));
//       return;
//     }
//     if (file.size > 2 * 1024 * 1024) {
//       setErrors((prev) => ({ ...prev, media: "Max file size is 2MB." }));
//       return;
//     }
//     onUpdate({ ...item, media: file });
//   };

//   const validateCard = () => {
//     const cardErrors = {};
//     if (!item.name?.trim()) cardErrors.name = `${type === "award" ? "Award / Achievement" : "Achievement"} name is required`;
//     if (!item.description?.trim()) cardErrors.description = "Description is required";
//     return cardErrors;
//   };

//   const cardErrors = validateCard();

//   return (
//     <div
//       // className={`relative rounded-2xl p-6 mb-6 border transition-all duration-200 ${
//       //   item.hidden ? "opacity-50 border-[#3A3A3A]" : "border-[#c90000]"
//       // } bg-[#070C11]`}
//    className={`relative rounded-2xl p-6 mb-6 border transition-all duration-200
//     ${
//       item.hidden
//         ? "opacity-50 border-[#3A3A3A]"
//         : (showErrors && (cardErrors.name || cardErrors.description))
//         ? "border-[#c90000]"
//         : "border-[#1E293B]"
//     } bg-[#070C11]`}
//     >
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4">
//         <div className="flex items-center gap-3">
//           <h4 className="font-semibold text-xl text-white">
//             {item.name || (type === "award" ? "Untitle Award / Achievement" : "Unnamed Achievement")}
//           </h4>
//         </div>

//         <div className="flex gap-2 items-center">
//           <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-indigo-400 p-2 rounded-lg">
//             {isOpen ? <FiChevronUp /> : <FiChevronDown />}
//           </button>
//           <button
//             onClick={onToggleHidden}
//             className={`p-2 rounded-lg ${
//               item.hidden ? "text-indigo-400" : "text-gray-400 hover:text-indigo-400"
//             }`}
//           >
//             {item.hidden ? <FiEye /> : <FiEyeOff />}
//           </button>
//           <button onClick={onRemove} className="text-gray-400 hover:text-red-400 p-2 rounded-lg">
//             <FiTrash2 />
//           </button>
//         </div>
//       </div>

//       {/* Collapsible Form */}
//       {isOpen && (
//         <div className="space-y-2 mt-4">
//           <InputWithCount
//             label={titleLabel}
//             value={item.name}
//             onChange={(value) => handleFieldChange("name", value)}
//             maxLength={100}
//             error={showErrors && cardErrors.name}
//           />

//           <InputWithCount
//             label={issuerLabel}
//             value={item.issuer}
//             onChange={(value) => handleFieldChange("issuer", value)}
//             maxLength={100}
//           />

//           <MediaUpload
//             label={`Upload ${type === "award" ? "Award Certificate" : "Achievement Media"} (Optional)`}
//             accept="image/*"
//             maxSizeMB={2}
//             initialFile={item.media}
//             onFileSelect={handleFileChange}
//           />
//           {errors.media && <p className="text-red-500 text-sm">{errors.media}</p>}

//           <div>
//             <label className="text-sm font-medium text-gray-200 mb-2 block">Description</label>
//             <RichTextEditor
//               value={item.description}
//               onChange={(value) => handleFieldChange("description", value)}
//               placeholder={descPlaceholder}
//               small
//             />
//             {showErrors && cardErrors.description && (
//               <p className="text-red-500 text-sm mt-1">{cardErrors.description}</p>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };


// export default AwardAchivement;



// import { useState } from "react";
// import { FiTrash2, FiEye, FiEyeOff, FiChevronDown, FiChevronUp } from "react-icons/fi";
// import { InputWithCount } from "../components/FormInput";
// import RichTextEditor from "./resume-building/RichTextEditor";
// import MediaUpload from "../components/MediaUpload";

// const AwardAchivement = ({ 
//   item, 
//   onUpdate, 
//   onRemove, 
//   onToggleHidden, 
//   showErrors = false
// }) => {
//   const [isOpen, setIsOpen] = useState(!item.name);
//   const [errors, setErrors] = useState({});

//   const handleFieldChange = (field, value) => {
//     onUpdate({ ...item, [field]: value });
//     if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
//   };

//   const handleFileChange = (file) => {
//     if (!file) return;
//     if (!file.type.startsWith("image/")) {
//       setErrors((prev) => ({ ...prev, media: "Only image files are allowed." }));
//       return;
//     }
//     if (file.size > 2 * 1024 * 1024) {
//       setErrors((prev) => ({ ...prev, media: "Max file size is 2MB." }));
//       return;
//     }
//     onUpdate({ ...item, media: file });
//   };

//   const validateCard = () => {
//     const cardErrors = {};
//     if (!item.name?.trim()) cardErrors.name = "Award/Achievement name is required";
//     if (!item.description?.trim()) cardErrors.description = "Description is required";
//     return cardErrors;
//   };

//   const cardErrors = validateCard();

//   return (
//     <div
//       className={`relative rounded-2xl p-6 mb-6 border transition-all duration-200
//         ${
//           item.hidden
//             ? "opacity-50 border-[#3A3A3A]"
//             : (showErrors && (cardErrors.name || cardErrors.description))
//             ? "border-[#c90000]"
//             : "border-[#1E293B]"
//         } bg-[#070C11]`}
//     >
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4">
//         <div className="flex items-center gap-3">
//           <h4 className="font-semibold text-xl text-white">
//             {item.name || "Untitled Award / Achievement"}
//           </h4>
//         </div>

//         <div className="flex gap-2 items-center">
//           <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-indigo-400 p-2 rounded-lg">
//             {isOpen ? <FiChevronUp /> : <FiChevronDown />}
//           </button>
//           <button
//             onClick={onToggleHidden}
//             className={`p-2 rounded-lg ${
//               item.hidden ? "text-indigo-400" : "text-gray-400 hover:text-indigo-400"
//             }`}
//           >
//             {item.hidden ? <FiEye /> : <FiEyeOff />}
//           </button>
//           <button onClick={onRemove} className="text-gray-400 hover:text-red-400 p-2 rounded-lg">
//             <FiTrash2 />
//           </button>
//         </div>
//       </div>

//       {/* Collapsible Form */}
//       {isOpen && (
//         <div className="space-y-2 mt-4">
//           <InputWithCount
//             label="Award / Achievement Name*"
//             value={item.name}
//             onChange={(value) => handleFieldChange("name", value)}
//             maxLength={100}
//             error={showErrors && cardErrors.name}
//           />

//           <InputWithCount
//             label="Issuer / Organization"
//             value={item.issuer}
//             onChange={(value) => handleFieldChange("issuer", value)}
//             maxLength={100}
//           />

//           <MediaUpload
//             label="Upload Certificate / Media (Optional)"
//             accept="image/*"
//             maxSizeMB={2}
//             initialFile={item.media}
//             onFileSelect={handleFileChange}
//           />
//           {errors.media && <p className="text-red-500 text-sm">{errors.media}</p>}

//           <div>
//             <label className="text-sm font-medium text-gray-200 mb-2 block">Description*</label>
//             <RichTextEditor
//               value={item.description}
//               onChange={(value) => handleFieldChange("description", value)}
//               placeholder="Describe your award/achievement, your role, significance, and impact..."
//               small
//             />
//             {showErrors && cardErrors.description && (
//               <p className="text-red-500 text-sm mt-1">{cardErrors.description}</p>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AwardAchivement;
import { useState } from "react";
import { FiTrash2, FiEye, FiEyeOff, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { InputWithCount } from "../components/FormInput";
import RichTextEditor from "./resume-building/RichTextEditor";
import MediaUpload from "../components/MediaUpload";

const AwardAchivement = ({ 
  item, 
  onUpdate, 
  onRemove, 
  onToggleHidden, 
  showErrors = false
}) => {
  const [isOpen, setIsOpen] = useState(!item.name);
  const [errors, setErrors] = useState({});

  const handleFieldChange = (field, value) => {
    onUpdate({ ...item, [field]: value });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleFileChange = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, media: "Only image files are allowed." }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, media: "Max file size is 2MB." }));
      return;
    }
    onUpdate({ ...item, media: file });
  };

  const validateCard = () => {
    const cardErrors = {};
    if (!item.name?.trim()) cardErrors.name = "Award/Achievement name is required";
    if (!item.description?.trim()) cardErrors.description = "Description is required";
    return cardErrors;
  };

  const cardErrors = validateCard();

  return (
    <div
      className={`relative rounded-2xl p-6 mb-6 border transition-all duration-200
        ${
          item.hidden
            ? "opacity-50 border-[#3A3A3A]"
            : (showErrors && (cardErrors.name || cardErrors.description))
            ? "border-[#c90000]"
            : "border-[#1E293B]"
        } bg-[#070C11]`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <h4 className="font-semibold text-xl text-white">
            {item.name || "Untitled Award / Achievement"}
          </h4>
        </div>

        <div className="flex gap-2 items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-indigo-400 p-2 rounded-lg">
            {isOpen ? <FiChevronUp /> : <FiChevronDown />}
          </button>
          <button
            onClick={onToggleHidden}
            className={`p-2 rounded-lg ${
              item.hidden ? "text-indigo-400" : "text-gray-400 hover:text-indigo-400"
            }`}
          >
            {item.hidden ? <FiEye /> : <FiEyeOff />}
          </button>
          <button onClick={onRemove} className="text-gray-400 hover:text-red-400 p-2 rounded-lg">
            <FiTrash2 />
          </button>
        </div>
      </div>

      {/* Collapsible Form */}
      {isOpen && (
        <div className="space-y-2 mt-4">
          <InputWithCount
            label="Award *"
            value={item.name}
            onChange={(value) => handleFieldChange("name", value)}
            maxLength={100}
            error={showErrors && cardErrors.name}
          />

          <InputWithCount
            label="Issuer / Organization"
            value={item.issuer}
            onChange={(value) => handleFieldChange("issuer", value)}
            maxLength={100}
          />

          <MediaUpload
            label="Upload Certificate / Media (Optional)"
            accept="image/*"
            maxSizeMB={2}
            initialFile={item.media}
            onFileSelect={handleFileChange}
          />
          {errors.media && <p className="text-red-500 text-sm">{errors.media}</p>}

          <div>
            <label className="text-sm font-medium text-gray-200 mb-2 block">Description*</label>
            <RichTextEditor
              value={item.description}
              onChange={(value) => handleFieldChange("description", value)}
              placeholder="Describe your award/achievement, your role, significance, and impact..."
              small
            />
            {showErrors && cardErrors.description && (
              <p className="text-red-500 text-sm mt-1">{cardErrors.description}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AwardAchivement;