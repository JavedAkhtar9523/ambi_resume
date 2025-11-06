// import { useState } from "react";
// import { resumeTemplates, templateCategories } from "./templateManager.js";

// const TemplateModal = ({ isOpen, onClose, onTemplateSelect, currentTemplate }) => {
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');

//   if (!isOpen) return null;

//   // Enhanced categories with icons and counts
//   const categories = {
//     all: { name: 'All Templates', icon: '🌐', count: Object.values(resumeTemplates).length },
//     modern: { name: 'Modern', icon: '⚡', count: templateCategories.modern?.length || 0 },
//     professional: { name: 'Professional', icon: '💼', count: templateCategories.professional?.length || 0 },
//     creative: { name: 'Creative', icon: '🎨', count: templateCategories.creative?.length || 0 },
//     executive: { name: 'Executive', icon: '👔', count: templateCategories.executive?.length || 0 },
//     tech: { name: 'Technology', icon: '💻', count: templateCategories.tech?.length || 0 },
//     minimal: { name: 'Minimal', icon: '📄', count: templateCategories.minimal?.length || 0 },
//     academic: { name: 'Academic', icon: '🎓', count: templateCategories.academic?.length || 0 }
//   };

//   // Filter templates based on category and search
//   const availableTemplates = Object.values(resumeTemplates).filter(template => {
//     const matchesCategory = selectedCategory === 'all' ||
//       templateCategories[selectedCategory]?.includes(template.id);
//     const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       template.description.toLowerCase().includes(searchTerm.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   // Template preview colors for visual representation
//   const getTemplatePreview = (template) => {
//     const previews = {
//       modern: ['bg-gradient-to-br from-blue-500 to-purple-600', 'from-green-500 to-blue-600'],
//       professional: ['bg-gradient-to-br from-gray-700 to-gray-900', 'from-blue-600 to-blue-800'],
//       creative: ['bg-gradient-to-br from-purple-500 to-pink-600', 'from-orange-500 to-red-600'],
//       executive: ['bg-gradient-to-br from-blue-800 to-navy-900', 'from-gray-800 to-gray-900'],
//       tech: ['bg-gradient-to-br from-cyan-500 to-blue-600', 'from-green-600 to-teal-700'],
//       minimal: ['bg-gradient-to-br from-white to-gray-100 border', 'from-gray-100 to-gray-200 border'],
//       academic: ['bg-gradient-to-br from-blue-600 to-indigo-700', 'from-green-600 to-emerald-700']
//     };

//     return previews[template.style] || previews.modern;
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//       <div className="bg-gray-900 rounded-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden border border-gray-700 shadow-2xl">
//         {/* Header */}
//         <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-gray-800 to-gray-900">
//           <div className="flex justify-between items-center">
//             <div>
//               <h2 className="text-2xl font-bold text-white">Choose Your Resume Template</h2>
//               <p className="text-gray-400 mt-1">Select from professionally designed templates</p>
//             </div>
//             <button
//               onClick={onClose}
//               className="text-gray-400 hover:text-white text-2xl bg-gray-800 hover:bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center transition-all"
//             >
//               ×
//             </button>
//           </div>

//           {/* Search Bar */}
//           <div className="mt-4">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search templates..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//               <div className="absolute right-3 top-3 text-gray-400">
//                 🔍
//               </div>
//             </div>
//           </div>

//           {/* Category Filter */}
//           <div className="flex gap-2 mt-4 overflow-x-auto pb-2 custom-scroll">
//             {Object.entries(categories).map(([key, category]) => (
//               <button
//                 key={key}
//                 onClick={() => setSelectedCategory(key)}
//                 className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 whitespace-nowrap ${
//                   selectedCategory === key
//                     ? 'bg-blue-600 text-white border-blue-600 shadow-lg scale-105'
//                     : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700 hover:border-gray-500'
//                 }`}
//               >
//                 <span className="text-sm">{category.icon}</span>
//                 <span className="text-sm font-medium">{category.name}</span>
//                 <span className={`text-xs px-1.5 py-0.5 rounded-full ${
//                   selectedCategory === key ? 'bg-blue-500' : 'bg-gray-700'
//                 }`}>
//                   {category.count}
//                 </span>
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Templates Grid */}
//         <div className="p-6 bg-gray-900 overflow-y-auto max-h-[60vh]">
//           {availableTemplates.length === 0 ? (
//             <div className="text-center py-12">
//               <div className="text-6xl mb-4">🔍</div>
//               <h3 className="text-xl font-semibold text-white mb-2">No templates found</h3>
//               <p className="text-gray-400">Try adjusting your search or filter criteria</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {availableTemplates.map(template => {
//                 const [bgGradient, accentGradient] = getTemplatePreview(template);
//                 return (
//                   <div
//                     key={template.id}
//                     className={`group cursor-pointer transition-all duration-300 hover:scale-105 ${
//                       currentTemplate === template.id
//                         ? 'ring-4 ring-blue-500 ring-opacity-50'
//                         : 'hover:ring-2 hover:ring-gray-500'
//                     }`}
//                     onClick={() => onTemplateSelect(template.id)}
//                   >
//                     <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
//                       {/* Template Preview */}
//                       <div className={`aspect-[1/1.414] relative ${bgGradient} p-4`}>
//                         {/* Mock resume content */}
//                         <div className="absolute top-4 left-4 right-4">
//                           <div className={`h-3 ${accentGradient} rounded-full mb-3`}></div>
//                           <div className="h-2 bg-white bg-opacity-20 rounded-full mb-2 w-3/4"></div>
//                           <div className="h-2 bg-white bg-opacity-20 rounded-full mb-2 w-1/2"></div>
//                         </div>
//                         <div className="absolute bottom-4 left-4 right-4">
//                           <div className="h-8 bg-white bg-opacity-10 rounded-lg mb-2"></div>
//                           <div className="flex gap-1">
//                             <div className="h-2 bg-white bg-opacity-20 rounded-full flex-1"></div>
//                             <div className="h-2 bg-white bg-opacity-20 rounded-full flex-1"></div>
//                             <div className="h-2 bg-white bg-opacity-20 rounded-full flex-1"></div>
//                           </div>
//                         </div>

//                         {/* Hover Overlay */}
//                         <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
//                           <div className="opacity-0 group-hover:opacity-100 transition-opacity">
//                             <div className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm">
//                               Preview Template
//                             </div>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Template Info */}
//                       <div className="p-4 bg-gray-800">
//                         <div className="flex justify-between items-start mb-2">
//                           <h3 className="font-bold text-white text-sm">{template.name}</h3>
//                           {currentTemplate === template.id && (
//                             <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">
//                               Selected
//                             </span>
//                           )}
//                         </div>
//                         <p className="text-gray-400 text-xs mb-3">{template.description}</p>
//                         <div className="flex justify-between items-center">
//                           <span className="text-xs text-gray-500">{template.style}</span>
//                           <span className="text-xs text-yellow-400">⭐ {template.rating || '4.5'}</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="p-6 border-t border-gray-700 bg-gray-800 flex justify-between items-center">
//           <div className="text-gray-400 text-sm">
//             {availableTemplates.length} templates found
//           </div>
//           <div className="flex gap-3">
//             <button
//               onClick={onClose}
//               className="px-6 py-2.5 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition-all border border-gray-600"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={onClose}
//               className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold"
//             >
//               Apply Template
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TemplateModal;

// "use client";
// import { useState, useMemo } from "react";
// import {
//   resumeTemplates,
//   templateCategories,
//   experienceLevels,
//   layoutTypes,
//   templateRecommendations
// } from "./templateManager";

// const TemplateModal = ({ isOpen, onClose, onTemplateSelect, currentTemplate, userData }) => {
//   // All hooks must be called unconditionally at the top level
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [selectedExperience, setSelectedExperience] = useState('all');
//   const [selectedLayout, setSelectedLayout] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [viewMode, setViewMode] = useState('grid');

//   // Filter templates with multiple criteria - ALWAYS call useMemo unconditionally
//   const filteredTemplates = useMemo(() => {
//     let filtered = Object.values(resumeTemplates);

//     // Category filter
//     if (selectedCategory !== 'all') {
//       filtered = filtered.filter(template => template.category === selectedCategory);
//     }

//     // Experience level filter
//     if (selectedExperience !== 'all') {
//       filtered = filtered.filter(template => template.experienceLevel === selectedExperience);
//     }

//     // Layout filter
//     if (selectedLayout !== 'all') {
//       filtered = filtered.filter(template => template.layout === selectedLayout);
//     }

//     // Search filter
//     if (searchTerm) {
//       filtered = filtered.filter(template =>
//         template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         (template.recommendedFor && template.recommendedFor.some(role =>
//           role.toLowerCase().includes(searchTerm.toLowerCase())
//         ))
//       );
//     }

//     return filtered;
//   }, [selectedCategory, selectedExperience, selectedLayout, searchTerm]);

//   // Get recommended templates - also unconditional
//   const recommendedTemplates = useMemo(() => {
//     if (!userData?.targetRole) return [];
//     return templateRecommendations[userData.targetRole] || [];
//   }, [userData?.targetRole]);

//   // Template preview generator - unconditional
//   const generateTemplatePreview = useMemo(() => (template) => {
//     const previewStyles = {
//       modern: ['bg-gradient-to-br from-blue-500 to-purple-600', 'from-green-400 to-blue-500'],
//       classic: ['bg-gradient-to-br from-gray-600 to-gray-800', 'from-yellow-400 to-orange-500'],
//       creative: ['bg-gradient-to-br from-pink-500 to-red-500', 'from-purple-400 to-pink-500'],
//       professional: ['bg-gradient-to-br from-blue-600 to-blue-800', 'from-teal-400 to-cyan-500']
//     };

//     return previewStyles[template.style] || previewStyles.modern;
//   }, []);

//   const clearFilters = () => {
//     setSelectedCategory('all');
//     setSelectedExperience('all');
//     setSelectedLayout('all');
//     setSearchTerm('');
//   };

//   // Early return after all hooks are called
//   if (!isOpen) return null;

//   // Rest of your component JSX...
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//       <div className="bg-gray-900 rounded-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden border border-gray-700 shadow-2xl">
//         {/* Header */}
//         <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-gray-800 to-gray-900 sticky top-0 z-10">
//           <div className="flex justify-between items-start">
//             <div className="flex-1">
//               <h2 className="text-3xl font-bold text-white mb-2">Choose Your Resume Template</h2>
//               <p className="text-gray-400">50+ professionally designed templates optimized for ATS</p>

//               {/* Quick Stats */}
//               <div className="flex gap-6 mt-4 text-sm">
//                 <div className="flex items-center gap-2 text-green-400">
//                   <span className="w-2 h-2 bg-green-500 rounded-full"></span>
//                   <span>{Object.values(resumeTemplates).filter(t => t.atsFriendly).length} ATS Friendly</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-blue-400">
//                   <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
//                   <span>{Object.keys(templateCategories).length} Industries</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-purple-400">
//                   <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
//                   <span>Global Compatibility</span>
//                 </div>
//               </div>
//             </div>

//             <button
//               onClick={onClose}
//               className="text-gray-400 hover:text-white text-2xl bg-gray-800 hover:bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center transition-all ml-4"
//             >
//               ×
//             </button>
//           </div>

//           {/* Search Bar */}
//           <div className="mt-6">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search templates by name, role, or industry..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
//               />
//               <div className="absolute right-3 top-3 text-gray-400 text-xl">
//                 🔍
//               </div>
//             </div>
//           </div>

//           {/* Filter Sections */}
//           <div className="mt-6 space-y-4">
//             {/* Category Filter */}
//             <div>
//               <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">Industry</h3>
//               <div className="flex gap-2 overflow-x-auto pb-2 custom-scroll">
//                 <button
//                   onClick={() => setSelectedCategory('all')}
//                   className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 whitespace-nowrap ${
//                     selectedCategory === 'all'
//                       ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
//                       : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700'
//                   }`}
//                 >
//                   <span>🌐</span>
//                   <span>All Industries</span>
//                 </button>
//                 {Object.entries(templateCategories).map(([key, category]) => (
//                   <button
//                     key={key}
//                     onClick={() => setSelectedCategory(key)}
//                     className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 whitespace-nowrap ${
//                       selectedCategory === key
//                         ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
//                         : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700'
//                     }`}
//                   >
//                     <span>{category.icon}</span>
//                     <span>{category.name}</span>
//                     <span className={`text-xs px-1.5 py-0.5 rounded-full ${
//                       selectedCategory === key ? 'bg-blue-500' : 'bg-gray-700'
//                     }`}>
//                       {category.templates?.length || 0}
//                     </span>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Experience Level Filter */}
//             <div>
//               <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">Experience Level</h3>
//               <div className="flex gap-2 overflow-x-auto pb-2 custom-scroll">
//                 <button
//                   onClick={() => setSelectedExperience('all')}
//                   className={`px-4 py-2 rounded-xl border transition-all duration-200 whitespace-nowrap ${
//                     selectedExperience === 'all'
//                       ? 'bg-green-600 text-white border-green-600 shadow-lg'
//                       : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700'
//                   }`}
//                 >
//                   All Levels
//                 </button>
//                 {Object.entries(experienceLevels).map(([key, level]) => (
//                   <button
//                     key={key}
//                     onClick={() => setSelectedExperience(key)}
//                     className={`px-4 py-2 rounded-xl border transition-all duration-200 whitespace-nowrap ${
//                       selectedExperience === key
//                         ? 'bg-green-600 text-white border-green-600 shadow-lg'
//                         : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700'
//                     }`}
//                   >
//                     {level.name}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Layout Filter */}
//             <div>
//               <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">Layout Style</h3>
//               <div className="flex gap-2 overflow-x-auto pb-2 custom-scroll">
//                 <button
//                   onClick={() => setSelectedLayout('all')}
//                   className={`px-4 py-2 rounded-xl border transition-all duration-200 whitespace-nowrap ${
//                     selectedLayout === 'all'
//                       ? 'bg-purple-600 text-white border-purple-600 shadow-lg'
//                       : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700'
//                   }`}
//                 >
//                   All Layouts
//                 </button>
//                 {Object.entries(layoutTypes).map(([key, layout]) => (
//                   <button
//                     key={key}
//                     onClick={() => setSelectedLayout(key)}
//                     className={`px-4 py-2 rounded-xl border transition-all duration-200 whitespace-nowrap ${
//                       selectedLayout === key
//                         ? 'bg-purple-600 text-white border-purple-600 shadow-lg'
//                         : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700'
//                     }`}
//                   >
//                     {layout.name}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Active Filters & Clear */}
//           {(selectedCategory !== 'all' || selectedExperience !== 'all' || selectedLayout !== 'all' || searchTerm) && (
//             <div className="mt-4 flex items-center justify-between">
//               <div className="flex items-center gap-2 text-sm text-gray-400">
//                 <span>Active filters:</span>
//                 {selectedCategory !== 'all' && (
//                   <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs">
//                     {templateCategories[selectedCategory]?.name}
//                   </span>
//                 )}
//                 {selectedExperience !== 'all' && (
//                   <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">
//                     {experienceLevels[selectedExperience]?.name}
//                   </span>
//                 )}
//                 {selectedLayout !== 'all' && (
//                   <span className="bg-purple-600 text-white px-2 py-1 rounded text-xs">
//                     {layoutTypes[selectedLayout]?.name}
//                   </span>
//                 )}
//                 {searchTerm && (
//                   <span className="bg-yellow-600 text-white px-2 py-1 rounded text-xs">
//                     Search: "{searchTerm}"
//                   </span>
//                 )}
//               </div>
//               <button
//                 onClick={clearFilters}
//                 className="text-gray-400 hover:text-white text-sm underline"
//               >
//                 Clear all filters
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Templates Grid */}
//         <div className="p-6 bg-gray-900 overflow-y-auto max-h-[60vh]">
//           {/* Recommended Section */}
//           {recommendedTemplates.length > 0 && searchTerm === '' && selectedCategory === 'all' && (
//             <div className="mb-8">
//               <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
//                 <span className="text-yellow-400">⭐</span>
//                 Recommended for {userData?.targetRole}
//               </h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6">
//                 {recommendedTemplates.slice(0, 4).map(templateId => {
//                   const template = resumeTemplates[templateId];
//                   if (!template) return null;
//                   const [bgGradient, accentGradient] = generateTemplatePreview(template);

//                   return (
//                     <TemplateCard
//                       key={template.id}
//                       template={template}
//                       bgGradient={bgGradient}
//                       accentGradient={accentGradient}
//                       currentTemplate={currentTemplate}
//                       onTemplateSelect={onTemplateSelect}
//                       isRecommended={true}
//                     />
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* Main Templates Grid */}
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-xl font-bold text-white">
//                 {filteredTemplates.length} Templates Found
//                 {selectedCategory !== 'all' && ` in ${templateCategories[selectedCategory]?.name}`}
//               </h3>

//               <div className="flex items-center gap-4">
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() => setViewMode('grid')}
//                     className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}
//                   >
//                     ▦ Grid
//                   </button>
//                   <button
//                     onClick={() => setViewMode('list')}
//                     className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}
//                   >
//                     ☰ List
//                   </button>
//                 </div>

//                 <select
//                   className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm"
//                   onChange={(e) => {
//                     // Handle sort logic here
//                     console.log('Sort by:', e.target.value);
//                   }}
//                 >
//                   <option value="recommended">Sort: Recommended</option>
//                   <option value="popular">Sort: Most Popular</option>
//                   <option value="rating">Sort: Highest Rated</option>
//                   <option value="ats">Sort: ATS Friendly First</option>
//                 </select>
//               </div>
//             </div>

//             {filteredTemplates.length === 0 ? (
//               <div className="text-center py-12">
//                 <div className="text-6xl mb-4">🔍</div>
//                 <h3 className="text-xl font-semibold text-white mb-2">No templates found</h3>
//                 <p className="text-gray-400 mb-4">Try adjusting your search or filter criteria</p>
//                 <button
//                   onClick={clearFilters}
//                   className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   Show All Templates
//                 </button>
//               </div>
//             ) : viewMode === 'grid' ? (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                 {filteredTemplates.map(template => {
//                   const [bgGradient, accentGradient] = generateTemplatePreview(template);
//                   return (
//                     <TemplateCard
//                       key={template.id}
//                       template={template}
//                       bgGradient={bgGradient}
//                       accentGradient={accentGradient}
//                       currentTemplate={currentTemplate}
//                       onTemplateSelect={onTemplateSelect}
//                     />
//                   );
//                 })}
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 {filteredTemplates.map(template => (
//                   <TemplateListItem
//                     key={template.id}
//                     template={template}
//                     currentTemplate={currentTemplate}
//                     onTemplateSelect={onTemplateSelect}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="p-6 border-t border-gray-700 bg-gray-800 flex justify-between items-center">
//           <div className="text-gray-400 text-sm">
//             <div>Selected: <strong className="text-white">{resumeTemplates[currentTemplate]?.name || 'None'}</strong></div>
//             <div className="text-xs mt-1">{filteredTemplates.length} of {Object.keys(resumeTemplates).length} templates</div>
//           </div>
//           <div className="flex gap-3">
//             <button
//               onClick={onClose}
//               className="px-6 py-2.5 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition-all border border-gray-600"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={onClose}
//               className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold"
//             >
//               Apply Template
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Template Card Component (keep this the same)
// const TemplateCard = ({ template, bgGradient, accentGradient, currentTemplate, onTemplateSelect, isRecommended }) => {
//   return (
//     <div
//       className={`group cursor-pointer transition-all duration-300 hover:scale-105 ${
//         currentTemplate === template.id
//           ? 'ring-4 ring-blue-500 ring-opacity-50'
//           : 'hover:ring-2 hover:ring-gray-500'
//       } ${isRecommended ? 'ring-2 ring-yellow-400' : ''}`}
//       onClick={() => onTemplateSelect(template.id)}
//     >
//       <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 h-full flex flex-col">
//         {/* Template Preview */}
//         <div className={`aspect-[1/1.414] relative ${bgGradient} p-4 flex-1`}>
//           {/* Mock resume content */}
//           <div className="absolute top-4 left-4 right-4">
//             <div className={`h-3 ${accentGradient} rounded-full mb-3`}></div>
//             <div className="h-2 bg-white bg-opacity-20 rounded-full mb-2 w-3/4"></div>
//             <div className="h-2 bg-white bg-opacity-20 rounded-full mb-2 w-1/2"></div>
//           </div>
//           <div className="absolute bottom-4 left-4 right-4">
//             <div className="h-8 bg-white bg-opacity-10 rounded-lg mb-2"></div>
//             <div className="flex gap-1">
//               <div className="h-2 bg-white bg-opacity-20 rounded-full flex-1"></div>
//               <div className="h-2 bg-white bg-opacity-20 rounded-full flex-1"></div>
//               <div className="h-2 bg-white bg-opacity-20 rounded-full flex-1"></div>
//             </div>
//           </div>

//           {/* Badges */}
//           <div className="absolute top-2 right-2 flex gap-1">
//             {template.atsFriendly && (
//               <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">ATS</span>
//             )}
//             {isRecommended && (
//               <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">⭐</span>
//             )}
//           </div>

//           {/* Hover Overlay */}
//           <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
//             <div className="opacity-0 group-hover:opacity-100 transition-opacity">
//               <div className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm">
//                 Preview Template
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Template Info */}
//         <div className="p-4 bg-gray-800">
//           <div className="flex justify-between items-start mb-2">
//             <h3 className="font-bold text-white text-sm">{template.name}</h3>
//             {currentTemplate === template.id && (
//               <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">
//                 Selected
//               </span>
//             )}
//           </div>
//           <p className="text-gray-400 text-xs mb-3 line-clamp-2">{template.description}</p>

//           <div className="flex justify-between items-center mb-2">
//             <span className="text-xs text-gray-500 capitalize">{template.style}</span>
//             <span className="text-xs text-yellow-400 flex items-center gap-1">
//               ⭐ {template.rating}
//             </span>
//           </div>

//           <div className="flex flex-wrap gap-1">
//             {template.recommendedFor?.slice(0, 2).map(role => (
//               <span key={role} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
//                 {role}
//               </span>
//             ))}
//             {template.recommendedFor?.length > 2 && (
//               <span className="text-xs text-gray-500">+{template.recommendedFor.length - 2}</span>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Template List Item Component (keep this the same)
// const TemplateListItem = ({ template, currentTemplate, onTemplateSelect }) => {
//   return (
//     <div
//       className={`bg-gray-800 rounded-xl p-4 border transition-all cursor-pointer ${
//         currentTemplate === template.id
//           ? 'border-blue-500 bg-blue-900 bg-opacity-20'
//           : 'border-gray-700 hover:border-gray-500'
//       }`}
//       onClick={() => onTemplateSelect(template.id)}
//     >
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-4">
//           <div className="w-16 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"></div>
//           <div>
//             <h3 className="font-bold text-white text-lg">{template.name}</h3>
//             <p className="text-gray-400 text-sm">{template.description}</p>
//             <div className="flex items-center gap-4 mt-2">
//               <span className="text-xs text-gray-500">{template.category}</span>
//               <span className="text-xs text-gray-500">{template.experienceLevel}</span>
//               <span className="text-xs text-gray-500">{template.layout}</span>
//               {template.atsFriendly && (
//                 <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">ATS Friendly</span>
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="text-right">
//           <div className="text-yellow-400 text-sm flex items-center gap-1 justify-end">
//             ⭐ {template.rating}
//           </div>
//           <div className="text-gray-400 text-xs mt-1">
//             {template.popularity}% popular
//           </div>
//           {currentTemplate === template.id && (
//             <div className="text-green-400 text-xs mt-2 font-semibold">
//               ✓ Selected
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TemplateModal;

"use client";
import { useState, useMemo } from "react";
import { FiX, FiSearch, FiCheck, FiFilter } from "react-icons/fi";
import { FaCrown } from "react-icons/fa";
import { resumeTemplates } from "./templateManager";

// Mock data - replace with your actual data
const templateCategories = {
  technology: {
    name: "Technology & IT",
    description: "For software developers, engineers, IT professionals",
    icon: "💻",
    templates: ["tech-minimal", "developer-modern", "ai-specialist"],
  },
  business: {
    name: "Business & Management",
    description: "For managers, executives, business professionals",
    icon: "💼",
    templates: ["executive-classic", "manager-professional"],
  },
  creative: {
    name: "Creative & Design",
    description: "For designers, artists, creative professionals",
    icon: "🎨",
    templates: ["creative-portfolio", "designer-modern"],
  },
  healthcare: {
    name: "Healthcare",
    description: "For doctors, nurses, healthcare professionals",
    icon: "🏥",
    templates: ["healthcare-professional", "medical-modern"],
  },
};

const experienceLevels = {
  entry: {
    name: "Entry Level",
    description: "For freshers and 0-2 years experience",
  },
  mid: { name: "Mid Level", description: "For 2-5 years experience" },
  senior: { name: "Senior Level", description: "For 5+ years experience" },
  executive: {
    name: "Executive",
    description: "For C-level and leadership roles",
  },
};

// const resumeTemplates = {
//   "tech-minimal": {
//      id: 'professional', // This should match the case in switch statement
//     name: 'Professional',
//     category: "technology",
//     experienceLevel: "mid",
//     layout: "minimal",
//     style: "modern",
//     description: "Clean tech-focused design for developers",
//     rating: 4.8,
//     popularity: 95,
//     atsFriendly: true,
//     recommendedFor: ["Software Developer", "Web Developer"],
//   },
//   "developer-modern": {
//     id: "developer-modern",
//     name: "Developer Modern",
//     category: "technology",
//     experienceLevel: "mid",
//     layout: "twoColumn",
//     style: "modern",
//     description: "Modern layout with code-friendly design",
//     rating: 4.7,
//     popularity: 92,
//     atsFriendly: true,
//     recommendedFor: ["Full Stack Developer", "Backend Engineer"],
//   },
//   "executive-classic": {
//     id: "executive-classic",
//     name: "Executive Classic",
//     category: "business",
//     experienceLevel: "executive",
//     layout: "single",
//     style: "classic",
//     description: "Elegant design for senior leadership",
//     rating: 4.8,
//     popularity: 90,
//     atsFriendly: true,
//     recommendedFor: ["CEO", "Director", "VP"],
//   },
//   "creative-portfolio": {
//     id: "creative-portfolio",
//     name: "Creative Portfolio",
//     category: "creative",
//     experienceLevel: "mid",
//     layout: "twoColumn",
//     style: "creative",
//     description: "Visual-focused design for creatives",
//     rating: 4.7,
//     popularity: 89,
//     atsFriendly: false,
//     recommendedFor: ["Graphic Designer", "UI/UX Designer"],
//   },
// };

export default function TemplateModal({
  isOpen,
  onClose,
  onTemplateSelect,
  currentTemplate,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedExperience, setSelectedExperience] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(true);

  const filteredTemplates = useMemo(() => {
    let filtered = Object.values(resumeTemplates);

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (template) => template.category === selectedCategory
      );
    }

    if (selectedExperience !== "all") {
      filtered = filtered.filter(
        (template) => template.experienceLevel === selectedExperience
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (template) =>
          template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          template.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          template.recommendedFor.some((role) =>
            role.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    return filtered;
  }, [selectedCategory, selectedExperience, searchTerm]);

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedExperience("all");
    setSearchTerm("");
  };

  const handleTemplateSelect = (templateId) => {
    onTemplateSelect(templateId);
    // Don't auto-close, let parent handle it
  };

  const generateTemplatePreview = (template) => {
    const previewColors = {
      modern: { primary: "#2563eb", secondary: "#1e40af" },
      classic: { primary: "#4b5563", secondary: "#374151" },
      creative: { primary: "#ec4899", secondary: "#db2777" },
      professional: { primary: "#0d9488", secondary: "#0f766e" },
    };
    return previewColors[template.style] || previewColors.modern;
  };

  if (!isOpen) return null;

  const activeFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedExperience !== "all" ? 1 : 0) +
    (searchTerm ? 1 : 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-gray-900 rounded-2xl max-w-7xl w-full h-[95vh] flex flex-col border border-gray-700 shadow-2xl">
        {/* Header - Fixed */}
        <div className="flex-shrink-0 p-6 border-b border-gray-700 bg-gray-800">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-blue-600 rounded-xl">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">
                    Choose Your Template
                  </h2>
                  <p className="text-gray-400 text-sm">
                    Professional designs optimized for ATS systems
                  </p>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="flex gap-6 mt-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 border border-green-600 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-400 font-semibold text-xs">
                    {
                      Object.values(resumeTemplates).filter(
                        (t) => t.atsFriendly
                      ).length
                    }{" "}
                    ATS Friendly
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 border border-blue-600 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-blue-400 font-semibold text-xs">
                    {Object.keys(templateCategories).length} Industries
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 border border-purple-600 rounded-lg">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-purple-400 font-semibold text-xs">
                    Global Compatible
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white text-2xl bg-gray-800 hover:bg-gray-700 w-10 h-10 rounded-xl flex items-center justify-center transition-all border border-gray-700"
            >
              <FiX />
            </button>
          </div>
        </div>

        {/* Search & Filter Bar - Fixed */}
        <div className="flex-shrink-0 p-4 bg-gray-900 border-b border-gray-700">
          <div className="flex gap-3 items-center mb-4">
            {/* Search */}
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name, role, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <FiX className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all font-semibold text-sm ${
                showFilters
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600"
              }`}
            >
              <FiFilter className="w-4 h-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="px-2 py-0.5 bg-white bg-opacity-20 rounded-full text-xs font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="px-4 py-2.5 bg-gray-800 text-red-400 border border-red-600 rounded-xl hover:bg-red-900 hover:bg-opacity-20 transition-all font-semibold text-sm"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Filters Section */}
          {showFilters && (
            <div className="space-y-3">
              {/* Industry Filter */}
              <div>
                <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
                  Industry
                </h3>
                <div className="flex gap-2 overflow-x-auto pb-2 custom-scroll">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all whitespace-nowrap text-sm font-semibold ${
                      selectedCategory === "all"
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600"
                    }`}
                  >
                    <span>🌐</span>
                    All Industries
                  </button>
                  {Object.entries(templateCategories).map(([key, category]) => {
                    const count = Object.values(resumeTemplates).filter(
                      (t) => t.category === key
                    ).length;
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedCategory(key)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all whitespace-nowrap text-sm font-semibold ${
                          selectedCategory === key
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600"
                        }`}
                      >
                        <span>{category.icon}</span>
                        {category.name}
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                            selectedCategory === key
                              ? "bg-white bg-opacity-20"
                              : "bg-gray-700"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Experience Level Filter */}
              <div>
                <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
                  Experience Level
                </h3>
                <div className="flex gap-2 overflow-x-auto pb-2 custom-scroll">
                  <button
                    onClick={() => setSelectedExperience("all")}
                    className={`px-4 py-2 rounded-lg border transition-all whitespace-nowrap text-sm font-semibold ${
                      selectedExperience === "all"
                        ? "bg-green-600 text-white border-green-600"
                        : "bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600"
                    }`}
                  >
                    All Levels
                  </button>
                  {Object.entries(experienceLevels).map(([key, level]) => {
                    const count = Object.values(resumeTemplates).filter(
                      (t) => t.experienceLevel === key
                    ).length;
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedExperience(key)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all whitespace-nowrap text-sm font-semibold ${
                          selectedExperience === key
                            ? "bg-green-600 text-white border-green-600"
                            : "bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600"
                        }`}
                      >
                        {level.name}
                        {count > 0 && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                              selectedExperience === key
                                ? "bg-white bg-opacity-20"
                                : "bg-gray-700"
                            }`}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Templates Grid - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-900 custom-scroll">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-xl font-bold text-white">
                {filteredTemplates.length} Templates Found
              </h3>
              {selectedCategory !== "all" && (
                <p className="text-gray-400 text-sm mt-1">
                  in {templateCategories[selectedCategory]?.name}
                </p>
              )}
            </div>
          </div>

          {filteredTemplates.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2">
                No templates found
              </h3>
              <p className="text-gray-400 mb-4">
                Try adjusting your search or filter criteria
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold"
              >
                Show All Templates
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredTemplates.map((template) => {
                const isSelected = currentTemplate === template.id;
                const colors = generateTemplatePreview(template);

                return (
                  <div
                    key={template.id}
                    onClick={() => handleTemplateSelect(template.id)}
                    className={`group cursor-pointer transition-all duration-200 hover:scale-105 rounded-xl ${
                      isSelected
                        ? "ring-2 ring-blue-500 shadow-lg shadow-blue-500/50"
                        : "hover:ring-2 hover:ring-gray-600"
                    }`}
                  >
                    <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 h-full flex flex-col hover:border-gray-600 transition-all">
                      {/* <div
                        className="aspect-[1/1.414] relative p-4"
                        style={{ backgroundColor: colors.primary }}
                      >

                      
                        <div className="absolute top-4 left-4 right-4">
                          <div className="h-3 bg-white rounded-full mb-3"></div>
                          <div className="h-2 bg-white bg-opacity-70 rounded-full mb-2 w-3/4"></div>
                          <div className="h-2 bg-white bg-opacity-70 rounded-full mb-2 w-1/2"></div>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="h-8 bg-white bg-opacity-20 rounded-lg mb-2"></div>
                          <div className="flex gap-1">
                            <div className="h-2 bg-white bg-opacity-30 rounded-full flex-1"></div>
                            <div className="h-2 bg-white bg-opacity-30 rounded-full flex-1"></div>
                            <div className="h-2 bg-white bg-opacity-30 rounded-full flex-1"></div>
                          </div>
                        </div>

                    
                        <div className="absolute top-2 right-2 flex gap-1">
                          {template.atsFriendly && (
                            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                              ATS ✓
                            </span>
                          )}
                          {isSelected && (
                            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                              <FiCheck className="w-3 h-3" />
                            </span>
                          )}
                        </div>

                       
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-all">
                            <div className="bg-white text-gray-900 px-4 py-2 rounded-lg font-bold text-sm">
                              {isSelected ? "Selected ✓" : "Select Template"}
                            </div>
                          </div>
                        </div>
                      </div> */}
                      {/* ✅ Premium Badge */}
                      {template.isPremium && (
                        <div className="absolute top-2 right-2 z-10">
                          <span className="bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1 shadow-lg">
                            <FaCrown className="w-3 h-3" />
                            PREMIUM
                          </span>
                        </div>
                      )}
                      <img
                        src={template.img}
                        className="w-full h-full"
                        alt={template.name}
                      />

                      {/* Template Info */}
                      <div className="p-4 bg-gray-800 flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-white text-sm">
                            {template.name}
                          </h3>
                          {isSelected && (
                            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-gray-400 text-xs mb-3 line-clamp-2">
                          {template.description}
                        </p>

                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs text-gray-500 capitalize bg-gray-700 px-2 py-1 rounded">
                            {template.style}
                          </span>
                          <span className="text-xs text-yellow-400 flex items-center gap-1 font-semibold">
                            ⭐ {template.rating}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {template.recommendedFor?.slice(0, 2).map((role) => (
                            <span
                              key={role}
                              className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded"
                            >
                              {role}
                            </span>
                          ))}
                          {template.recommendedFor?.length > 2 && (
                            <span className="text-xs text-gray-500">
                              +{template.recommendedFor.length - 2}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer - Fixed */}
        <div className="flex-shrink-0 p-4 border-t border-gray-700 bg-gray-800">
          <div className="flex justify-between items-center">
            <div className="text-gray-400 text-sm">
              <div className="font-semibold text-white mb-1">
                Selected:{" "}
                <span className="text-blue-400">
                  {resumeTemplates[currentTemplate]?.name || "None"}
                </span>
              </div>
              <div className="text-xs">
                Showing {filteredTemplates.length} of{" "}
                {Object.keys(resumeTemplates).length} templates
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition-all border border-gray-600 font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold flex items-center gap-2"
              >
                <FiCheck className="w-4 h-4" />
                Apply Template
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scroll::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: #1f2937;
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #4b5563;
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
      `}</style>
    </div>
  );
}
