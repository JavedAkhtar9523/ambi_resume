

// "use client";
// import { 
//   FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, 
//   FaGraduationCap, FaGlobe, 
//   FaCertificate,
//   FaFolderOpen,
//   FaAward,
//   FaBook,
//   FaStar
// } from "react-icons/fa";
// import { 
//   formatMonthYear, 
//   getLocationText, 
//   shouldShowSection 
// } from "../../utils/resumeUtils";
// import PageBreakHandler from "../template/PageBreakHandler";
// import { getPlatformIconObject } from '../../utils/resumeUtils';

// const ProfessionalTemplate = ({ data, profileImage, currentFont, currentColor }) => {
//   const { 
//     personalInfo, 
//     profileSummary, 
//     projects, 
//     workExperience, 
//     education, 
//     skills, 
//     interests,
//     socialLinks,
//     certificates,
//     publications,
//     awards,
//     achievements,
//     awardsAchievements,
//     languages 
//   } = data;

//   // Font classes mapping
//   const fontClasses = {
//     inter: 'font-inter',
//     roboto: 'font-roboto', 
//     opensans: 'font-open-sans',
//     lato: 'font-lato',
//     montserrat: 'font-montserrat',
//     poppins: 'font-poppins',
//     playfair: 'font-playfair',
//     georgia: 'font-georgia',
//     times: 'font-times'
//   };

//   const currentFontClass = fontClasses[currentFont] || 'font-inter';

//   // Helper function for language level display
//   // const renderLanguageLevel = (level) => {
//   //   const levelMap = {
//   //     'beginner': 'Beginner',
//   //     'elementary': 'Elementary',
//   //     'intermediate': 'Intermediate',
//   //     'advanced': 'Advanced',
//   //     'fluent': 'Fluent',
//   //     'native': 'Native'
//   //   };
    
//   //   return (
//   //     <span className="text-gray-600 text-[12px]">
//   //       {levelMap[level] || level}
//   //     </span>
//   //   );
//   // };

//     // Language level dots
//   const renderLanguageLevel = (level) => {
//     const levelDots = {
//       beginner: 1,
//       intermediate: 3,
//       advanced: 4,
//       native: 5,
//     }[level?.toLowerCase()] || 0;

//     return (
//       <div className="flex gap-1">
//         {[...Array(5)].map((_, i) => (
//           <div
//             key={i}
//             className={`h-3 w-3 rounded-full ${
//               i < levelDots ? "bg-blue-500" : "bg-gray-300"
//             }`}
//           />
//         ))}
//       </div>
//     );
//   };

//   return (
//       <div className={`${currentFontClass}   font-sans min-h-screen`}>
        
//         {/* Header Section */}
//         <section className="text-center border-b border-gray-400 border-gray-300 p-8">
//           <h1 
//             className="text-3xl font-bold mb-2  uppercase tracking-wide"
//             // style={{ color: currentColor }}
//               style={{
//                     color: currentColor || "#414141"
//                   }}
//           >
//             {personalInfo.firstName} {personalInfo.lastName}
//           </h1>
          
//           {personalInfo.headline && (
//             <p className="text-[14px] text-gray-600 font-medium mb-2">{personalInfo.headline}</p>
//           )}
          
//           {/* Contact Information */}
//           <div className="flex justify-center flex-wrap gap-6 text-[12px] text-gray-600 ">
//             {personalInfo.email && (
//               <span className="flex items-center gap-2">
//                 <FaEnvelope className="text-gray-500" /> 
//                 {personalInfo.email}
//               </span>
//             )}
//             {personalInfo.phone && (
//               <span className="flex items-center gap-2">
//                 <FaPhone className="text-gray-500" /> 
//                 {personalInfo.phone}
//               </span>
//             )}
//             {getLocationText(personalInfo) && (
//               <span className="flex items-center gap-2">
//                 <FaMapMarkerAlt className="text-gray-500" /> 
//                 {getLocationText(personalInfo)}
//               </span>
//             )}
//           </div>

//           {/* Social Links */}
//           {socialLinks?.filter(link => link.url).length > 0 && (
//             <div className="flex justify-center flex-wrap gap-4">
//               {socialLinks.filter(link => link.url).map((link, i) => (
//                 <a
//                   key={`social-${i}`}
//                   href={link.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-[12px] font-medium"
//                 >
//                   {getPlatformIconObject(link.platform)}
//                   <span>
//                     {link.platform === "Other" ? (link.customName || "Website") : link.platform}
//                   </span>
//                 </a>
//               ))}
//             </div>
//           )}
//               {/* {socialLinks && socialLinks.length > 0 && (
//                   <div className="mt-3">
//                     <h2 
//                       className="text-[14px] flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-1"
//                       style={{
//                         borderColor: currentColor || "#9CA3AF",
//                         color: currentColor || "9CA3AF"
//                       }}
//                     >
//                       Social Links
//                     </h2>
//                     <div className="flex justify-center flex-wrap gap-4">
//                       {socialLinks.map((link, index) => {
//                         const IconComponent = getPlatformIconObject(link.platform);
//                         return (
//                           <a 
//                             key={index}
//                             href={link.url}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-[12px] font-medium"
//                           >
//                             {IconComponent}
//                             {link.customName ? <span>{link.customName}</span> : <span>{link.platform}</span>}
//                           </a>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )} */}
//         </section>

        
// <div className="px-10">
  
//         {/* Profile Summary */}
//         {profileSummary && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2   border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaBriefcase />
//               Career Objective
//             </h2>
//             <div
//               className="text-gray-700 text-[12px] leading-relaxed"
//               dangerouslySetInnerHTML={{ __html: profileSummary }}
//             />
//           </section>
//         )}

//         {/* Skills */}
//         {skills?.length > 0 && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               Skills
//             </h2>
//             <div className="space-y-1">
//                   {skills.map((category, idx) => (
//                     <div key={`skill-category-${idx}`} className="flex gap-1 flex-wrap break-inside-avoid">
//                       <h4 className="font-semibold text-gray-800 text-[12px] mb-2">
//                         {category.categoryName.toUpperCase()} :
//                       </h4>
//                       <div className="flex flex-wrap gap-x-3 gap-y-2">
//                         {category.skills.map((skill, i) => (
//                           <div
//                             key={`skill-${idx}-${i}`}
//                             className="text-gray-700 text-[12px]"
//                           >
//                            {skill}  • 
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//             {/* <div className="space-y-2">
//               {skills.map((category, idx) => (
//                 <div key={`skill-category-${idx}`} className="break-inside-avoid">
//                   <h4 className="font-semibold text-gray-800 text-lg mb-3 uppercase tracking-wide">
//                     {category.categoryName}
//                   </h4>
//                   <div className="flex flex-wrap gap-3">
//                     {category.skills.map((skill, i) => (
//                       <span
//                         key={`skill-${idx}-${i}`}
//                         className=" text-gray-800 px-4 py-2 rounded-lg text-[12px] border border-gray-300 font-medium"
//                       >
//                         {skill}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div> */}
//           </section>
//         )}

//         {/* Work Experience */}
//         {shouldShowSection(workExperience) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaBriefcase />
//               Work Experience
//             </h2>
//             <div className="space-y-2">
//               {workExperience.filter(exp => !exp.hidden).map((exp) => (
//                 <div key={exp.id} className="break-inside-avoid">
//                   <div className="flex justify-between items-start mb-3">
//                     <div className="flex-1">
//                       <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{exp.company}</h3>
//                       <p className="text-lg text-gray-700 font-medium mb-1">{exp.title}</p>
                   
//                                                 <p className="flex gap-2 text-[12px] text-gray-600">
//                             {exp.employmentType && <span>{exp.employmentType}</span>} 
//                             {exp.field && <span>{exp.field}</span>}
//                           </p>
       
//                     </div>
//                     <div className="text-right">
//                       <p className="text-gray-600 font-medium text-[12px]  px-3 py-1 rounded">
//                         {formatMonthYear(exp.startMonth, exp.startYear, 'long')} –{" "}
//                         {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endMonth, exp.endYear, 'long')}
//                       </p>
//                       {exp.location && (
//                         <p className="text-gray-500 text-[12px] mt-2 flex items-center justify-end gap-1">
//                           <FaMapMarkerAlt className="text-xs" /> {exp.location}
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                                         {exp.description && (
//                         <p 
//                           className="text-gray-700 text-[12px] leading-relaxed"
//                           dangerouslySetInnerHTML={{ __html: exp.description }} 
//                         />
//                       )}
//                   {exp.bullets?.length > 0 && (
//                     <ul className="list-disc ml-6 mt-2 text-gray-700 text-[12px]">
//                       {exp.bullets.map((bullet, i) => (
//                         <li key={`bullet-${exp.id}-${i}`}
//                           className="text-gray-700 text-[12px] leading-relaxed"
//                           dangerouslySetInnerHTML={{ __html: bullet }}
//                         />
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Education */}
//         {shouldShowSection(education) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaGraduationCap />
//               Education
//             </h2>
//             <div className="space-y-2">
//               {education.filter(edu => !edu.hidden).map((edu) => (
//                 <div key={edu.id} className="break-inside-avoid">
//                   <div className="flex justify-between items-start">
//                     <div className="flex-1">
//                       <h3 className="text-lg font-semibold text-gray-900 mb-1">{edu.course}</h3>
//                          {(edu.college || edu.level) && (
//                           <p className="text-gray-600 text-[12px] mb-1">
//                             {edu.level} {edu.college && ` • ${edu.college}`} 
//                           </p>
//                         )}

//                       {edu.specialisation && (
//                         <p className="text-gray-600 text-[12px]"><strong>Specialization:</strong> {edu.specialisation}</p>
//                       )}
//                     </div>
//                     <div className="text-right">
//                       <p className="text-gray-600 font-medium text-[12px]  px-3 py-1 rounded">
//                         {formatMonthYear(edu.startMonth, edu.startYear, 'long')} –{" "}
//                         {edu.currentlyStudying ? "Present" : formatMonthYear(edu.endMonth, edu.endYear, 'long')}
//                       </p>
//                       {edu.marks && (
//                         <p className="text-gray-500 text-[12px] mt-2"> <strong>GPA:</strong> {edu.marks}</p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Projects */}
//         {shouldShowSection(projects) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaFolderOpen />
//               Projects
//             </h2>
//             <div className="space-y-2">
//               {projects.filter(project => !project.hidden).map((project) => (
//                 <div key={project.id} className="break-inside-avoid">
//                   <div className="flex justify-between items-start mb-3">
//                     <div className="flex-1">
//                       <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.title}</h3>
//                       {project.organization && (
//                         <p className="text-gray-700 text-[14px]">{project.organization}</p>
//                       )}
//                     </div>
//                     <div className="text-right">
//                       <p className="text-gray-600 font-medium text-[12px]  px-3 py-1 rounded">
//                         {formatMonthYear(project.startMonth, project.startYear, 'long')} –{" "}
//                         {project.currentlyWorking ? "Present" : formatMonthYear(project.endMonth, project.endYear, 'long')}
//                       </p>
//                     </div>
//                   </div>
//                   {project.url && (
//                     <a href={project.url} target="_blank" className="text-blue-600 text-[12px] hover:underline  mb-3 flex items-center gap-2 font-medium">
//                       <FaGlobe /> View Project
//                     </a>
//                   )}
//                   {project.description && (
//                     <div
//                       className="text-gray-700 text-[12px] leading-relaxed mb-3"
//                       dangerouslySetInnerHTML={{ __html: project.description }}
//                     />
//                   )}
//                   {project.bullets?.length > 0 && (
//                     <ul className="list-disc ml-6 text-gray-700 text-[12px]">
//                       {project.bullets.map((bullet, i) => (
//                         <li
//                           key={`project-bullet-${project.id}-${i}`}
//                           className="text-gray-700 text-[12px] leading-relaxed"
//                           dangerouslySetInnerHTML={{ __html: bullet }}
//                         />
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Certificates */}
//         {shouldShowSection(certificates) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaCertificate />
//               Certifications
//             </h2>
//             <div className="space-y-2">
//               {certificates.filter(cert => !cert.hidden).map((cert) => (
//                 <div key={cert.id} className="break-inside-avoid flex justify-between items-start">
//                   <div className="flex-1">
//                     <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{cert.name}</h3>
//                     <p className="text-gray-700 text-[12px] mb-2">{cert.authority}</p>
//                     {cert.media && (
//                       <a
//                         href={typeof cert.media === "string" ? cert.media : URL.createObjectURL(cert.media)}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="font-medium text-[12px] text-gray-700 flex items-center gap-2 hover:text-gray-900"
//                       >
//                         <FaGlobe /> View Certificate
//                       </a>
//                     )}
//                   </div>
//                   {cert.issueDate && (
//                     <p className="text-gray-600 text-[12px]  px-3 py-1 rounded">
//                       Issued: {cert.issueDate}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Awards & Achievements */}
//         {shouldShowSection(awardsAchievements) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaAward />
//               Awards & Achievements
//             </h2>
//             <div className="space-y-2">
//               {awardsAchievements.filter(award => !award.hidden).map((award) => (
//                 <div key={award.id} className="break-inside-avoid">
//                   <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{award.title}</h3>
//                   <p className="text-gray-700 text-[12px] mb-2 flex items-center gap-2">
//                     <span>Issued by: {award.issuer}</span>
//                     {award.url && (
//                       <a target="_blank" href={`${award.url}`} className="font-bold text-gray-700 flex items-center gap-2 hover:text-gray-900">
//                         <FaGlobe /> View Link
//                       </a>
//                     )}
//                   </p>
//                   {award.description && (
//                     <div
//                       className="text-gray-700 text-[12px] leading-relaxed"
//                       dangerouslySetInnerHTML={{ __html: award.description }}
//                     />
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Publications */}
//         {shouldShowSection(publications) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaBook />
//               Publications
//             </h2>
//             <div className="space-y-2">
//               {publications.filter(pub => !pub.hidden).map((pub) => (
//                 <div key={pub.id} className="break-inside-avoid">
//                   <div className="flex justify-between items-start mb-2">
//                     <div className="flex-1">
//                       <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{pub.title}</h3>
//                       <p className="text-gray-700 text-[12px] mb-1 flex items-center gap-2">
//                         <span>Published by: {pub.publisher}</span>
//                         {pub.url && (
//                           <a target="_blank" href={`${pub.url}`} className="font-bold text-gray-700 flex items-center gap-2 hover:text-gray-900">
//                             <FaGlobe /> View Link
//                           </a>
//                         )}
//                       </p>
//                       {pub.authors && (
//                         <p className="text-gray-600 text-[12px]">
//                           <span className="font-semibold">Authors:</span> {pub.authors}
//                         </p>
//                       )}
//                     </div>
//                     {pub.publicationMonth && pub.publicationYear && (
//                       <p className="text-gray-600 text-[12px]  px-3 py-1 rounded">
//                         Published: {formatMonthYear(pub.publicationMonth, pub.publicationYear, 'long')}
//                       </p>
//                     )}
//                   </div>
//                   {pub.description && (
//                     <div
//                       className="text-gray-700 text-[12px] leading-relaxed mt-2"
//                       dangerouslySetInnerHTML={{ __html: pub.description }}
//                     />
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Interests */}
//         {interests?.length > 0 && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaStar />
//               Professional Interests
//             </h2>
//             {/* <div className="flex flex-wrap gap-3">
//               {interests.map((interest, idx) => (
//                 <span
//                   key={`interest-${idx}`}
//                   className=" text-gray-800 px-4 py-2 rounded-lg text-[12px] border border-gray-300 font-medium"
//                 >
//                   {interest}
//                 </span>
//               ))}
              
//             </div> */}
//             <div className="flex flex-wrap gap-2">
//                   {interests.map((interest, idx) => (
//                     <span
//                       key={`interest-${idx}`}
//                       className="text-gray-800 text-[12px]"
//                     >
//                       {interest}
//                     </span>
//                   ))}
//                 </div>
//           </section>
//         )}

//         {/* Languages */}
//         {languages?.length > 0 && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//                style={{
//                   borderColor: currentColor || "#9CA3AF",
//                   color: currentColor || "9CA3AF"
//                 }}
//             >
//               <FaGlobe />
//               Languages
//             </h2>

//              <div className="flex flex-col gap-1">
//                   {languages.map((language, idx) => (
//                     <div
//                       key={`language-${idx}`}
//                       className="flex items-center justify-between w-full break-inside-avoid"
//                     >
//                       <p className="text-gray-600">
//                         {language || "Unknown"}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//           </section>
//         )}

// </div>
//       </div>
//   );
// };

// export default ProfessionalTemplate;







// "use client";
// import { 
//   FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, 
//   FaGraduationCap, FaGlobe, 
//   FaCertificate,
//   FaFolderOpen,
//   FaAward,
//   FaBook,
//   FaStar
// } from "react-icons/fa";
// import { 
//   formatMonthYear, 
//   getLocationText, 
//   getProficiencyDots, 
//   shouldShowSection 
// } from "../../utils/resumeUtils";
// import PageBreakHandler from "../template/PageBreakHandler";
// import { getPlatformIconObject } from '../../utils/resumeUtils';

// const ProfessionalTemplate = ({ data, profileImage, currentFont, currentColor }) => {
//   const { 
//     personalInfo, 
//     profileSummary, 
//     projects, 
//     workExperience, 
//     education, 
//     skills, 
//     interests,
//     socialLinks,
//     certificates,
//     publications,
//     awards,
//     achievements,
//     awardsAchievements,
//     languages 
//   } = data;

//   // Font classes mapping
//   const fontClasses = {
//     inter: 'font-inter',
//     roboto: 'font-roboto', 
//     opensans: 'font-open-sans',
//     lato: 'font-lato',
//     montserrat: 'font-montserrat',
//     poppins: 'font-poppins',
//     playfair: 'font-playfair',
//     georgia: 'font-georgia',
//     times: 'font-times'
//   };

//   const currentFontClass = fontClasses[currentFont] || 'font-inter';

 


//     // Language level dots
//   // const renderLanguageLevel = (level) => {
//   //   const levelDots = {
//   //     beginner: 1,
//   //     intermediate: 3,
//   //     advanced: 4,
//   //     native: 5,
//   //   }[level?.toLowerCase()] || 0;

//   //   return (
//   //     <div className="flex gap-1">
//   //       {[...Array(5)].map((_, i) => (
//   //         <div
//   //           key={i}
//   //           className={`h-3 w-3 rounded-full ${
//   //             i < levelDots ? "bg-blue-500" : "bg-gray-300"
//   //           }`}
//   //         />
//   //       ))}
//   //     </div>
//   //   );
//   // };

//   return (
//     <PageBreakHandler template="professional" >
//   <div className={`${currentFontClass}   font-sans min-h-screen`}>
        
//         {/* Header Section */}
//         <section className="page-section text-center border-gray-400 p-8">
//           <h1 
//             className="text-3xl font-bold mb-2  uppercase tracking-wide"
//             style={{ color: currentColor || "#414141" }}
//           >
//             {personalInfo.firstName} {personalInfo.lastName}
//           </h1>
          
//           {personalInfo.headline && (
//             <p className="text-[14px] text-gray-600 font-medium mb-2">{personalInfo.headline}</p>
//           )}
          
//           {/* Contact Information */}
//           <div className="flex justify-center flex-wrap gap-6 text-[12px] text-gray-600 ">
//             {personalInfo.email && (
//               <span className="flex items-center gap-2">
//                 <FaEnvelope className="text-gray-500" /> 
//                 {personalInfo.email}
//               </span>
//             )}
//             {personalInfo.phone && (
//               <span className="flex items-center gap-2">
//                 <FaPhone className="text-gray-500" /> 
//                 {personalInfo.phone}
//               </span>
//             )}
//             {getLocationText(personalInfo) && (
//               <span className="flex items-center gap-2">
//                 <FaMapMarkerAlt className="text-gray-500" /> 
//                 {getLocationText(personalInfo)}
//               </span>
//             )}
//           </div>

//           {/* Social Links */}
//           {socialLinks?.filter(link => link.url).length > 0 && (
//             <div className="flex justify-center flex-wrap gap-4">
//               {socialLinks.filter(link => link.url).map((link, i) => (
//                 <a
//                   key={`social-${i}`}
//                   href={link.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-[12px] font-medium"
//                 >
//                   {getPlatformIconObject(link.platform)}
//                   <span>
//                     {link.platform === "Other" ? (link.customName || "Website") : link.platform}
//                   </span>
//                 </a>
//               ))}
//             </div>
//           )}
//         </section>

        
// <div className="px-2">
  
//         {/* Profile Summary */}
//         {profileSummary && (
//           <section className="page-section my-1">
//             <h2 
//               className="text-[14px] font-bold mb-1  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaBriefcase />
//               Career Objective
//             </h2>
//             <div
//               className="text-gray-700 text-[12px] leading-relaxed"
//               dangerouslySetInnerHTML={{ __html: profileSummary }}
//             />
//           </section>
//         )}

   
//         {/* Work Experience */}
//         {shouldShowSection(workExperience) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-1  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaBriefcase />
//               Work Experience
//             </h2>
//             <div className="space-y-2">
//               {workExperience.filter(exp => !exp.hidden).map((exp) => (
//                 <div key={exp.id} className="break-inside-avoid">
//                   <div className="flex justify-between items-start mb-3">
//                     <div className="flex-1">
//                       <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{exp.company}</h3>
//                       <p className="text-lg text-gray-700 font-medium mb-1">{exp.title}</p>
                   
//                                                 <p className="flex gap-2 text-[12px] text-gray-600">
//                             {exp.employmentType && <span>{exp.employmentType}</span>} 
//                             {exp.field && <span>{exp.field}</span>}
//                           </p>
       
//                     </div>
//                     <div className="text-right">
//                       <p className="text-gray-600 font-medium text-[12px]  px-3 py-1 rounded">
//                         {formatMonthYear(exp.startMonth, exp.startYear, 'long')} –{" "}
//                         {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endMonth, exp.endYear, 'long')}
//                       </p>
//                       {exp.location && (
//                         <p className="text-gray-500 text-[12px] mt-2 flex items-center justify-end gap-1">
//                           <FaMapMarkerAlt className="text-xs" /> {exp.location}
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                     {exp.description && (
//                         <p 
//                           className="text-gray-700 text-[12px] leading-relaxed"
//                           dangerouslySetInnerHTML={{ __html: exp.description }} 
//                         />
//                       )}
//                   {/* {exp.bullets?.length > 0 && (
//                     <ul className="list-disc ml-6 mt-2 text-gray-700 text-[12px]">
//                       {exp.bullets.map((bullet, i) => (
//                         <li key={`bullet-${exp.id}-${i}`}
//                           className="text-gray-700 text-[12px] leading-relaxed"
//                           dangerouslySetInnerHTML={{ __html: bullet }}
//                         />
//                       ))}
//                     </ul>
//                   )} */}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//      {/* Skills */}
//         {skills?.length > 0 && (
//           <section className="page-section">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               Skills
//             </h2>
//             <div className="space-y-1">
//                   {skills.map((category, idx) => (
//                     <div key={`skill-category-${idx}`} className="flex gap-1 flex-wrap break-inside-avoid">
//                       <h4 className="font-semibold text-gray-800 text-[12px] mb-2">
//                         {category.categoryName.toUpperCase()} :
//                       </h4>
//                       <div className="flex flex-wrap gap-x-3 gap-y-2">
//                         {category.skills.map((skill, i) => (
//                           <div
//                             key={`skill-${idx}-${i}`}
//                             className="text-gray-700 text-[12px]"
//                           >
//                            {skill}  • 
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//           </section>
//         )}

//         {/* Education */}
//         {shouldShowSection(education) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaGraduationCap />
//               Education
//             </h2>
//             <div className="space-y-2">
//               {education.filter(edu => !edu.hidden).map((edu) => (
//                 <div key={edu.id} className="break-inside-avoid">
//                   <div className="flex justify-between items-start">
//                     <div className="flex-1">
//                       <h3 className="text-[12px] font-medium text-gray-900 mb-1">{edu.course}</h3>
//                          {(edu.college || edu.level) && (
//                           <p className="text-gray-600 text-[12px] mb-1">
//                             {edu.level} {edu.college && ` • ${edu.college}`} 
//                           </p>
//                         )}

//                       {edu.specialisation && (
//                         <p className="text-gray-600 text-[12px]"><strong>Specialization:</strong> {edu.specialisation}</p>
//                       )}
//                     </div>
//                     <div className="text-right">
//                       <p className="text-gray-600 font-medium text-[12px]  px-3 py-1 rounded">
//                         {formatMonthYear(edu.startMonth, edu.startYear, 'long')} –{" "}
//                         {edu.currentlyStudying ? "Present" : formatMonthYear(edu.endMonth, edu.endYear, 'long')}
//                       </p>
//                       {edu.marks && (
//                         <p className="text-gray-500 text-[12px] mt-2"> <strong>GPA:</strong> {edu.marks}</p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Projects */}
//         {shouldShowSection(projects) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaFolderOpen />
//               Projects
//             </h2>
//             <div className="space-y-2">
//               {projects.filter(project => !project.hidden).map((project) => (
//                 <div key={project.id} className="break-inside-avoid">
//                   <div className="flex justify-between items-start mb-3">
//                     <div className="flex-1">
//                       <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.title}</h3>
//                       {project.organization && (
//                         <p className="text-gray-700 text-[14px]">{project.organization}</p>
//                       )}
//                     </div>
//                     <div className="text-right">
//                       <p className="text-gray-600 font-medium text-[12px]  px-3 py-1 rounded">
//                         {formatMonthYear(project.startMonth, project.startYear, 'long')} –{" "}
//                         {project.currentlyWorking ? "Present" : formatMonthYear(project.endMonth, project.endYear, 'long')}
//                       </p>
//                     </div>
//                   </div>
//                   {project.url && (
//                     <a href={project.url} target="_blank" className="text-blue-600 text-[12px] hover:underline  mb-3 flex items-center gap-2 font-medium">
//                       <FaGlobe /> View Project
//                     </a>
//                   )}
//                   {project.description && (
//                     <div
//                       className="text-gray-700 text-[12px] leading-relaxed mb-3"
//                       dangerouslySetInnerHTML={{ __html: project.description }}
//                     />
//                   )}
//                   {project.bullets?.length > 0 && (
//                     <ul className="list-disc ml-6 text-gray-700 text-[12px]">
//                       {project.bullets.map((bullet, i) => (
//                         <li
//                           key={`project-bullet-${project.id}-${i}`}
//                           className="text-gray-700 text-[12px] leading-relaxed"
//                           dangerouslySetInnerHTML={{ __html: bullet }}
//                         />
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Certificates */}
//         {shouldShowSection(certificates) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#4a4b4c",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaCertificate />
//               Certifications
//             </h2>
//             <div className="space-y-2">
//               {certificates.filter(cert => !cert.hidden).map((cert) => (
//                 <div key={cert.id} className="break-inside-avoid flex justify-between items-start">
//                   <div className="flex-1">
//                     <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{cert.name}</h3>
//                     <p className="text-gray-700 text-[12px] mb-2">{cert.authority}</p>
//                     {cert.media && (
//                       <a
//                         href={typeof cert.media === "string" ? cert.media : URL.createObjectURL(cert.media)}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="font-medium text-[12px] text-gray-700 flex items-center gap-2 hover:text-gray-900"
//                       >
//                         <FaGlobe /> View Certificate
//                       </a>
//                     )}
//                   </div>
//                   {cert.issueDate && (
//                     <p className="text-gray-600 text-[12px]  px-3 py-1 rounded">
//                       Issued: {cert.issueDate}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Awards & Achievements */}
//         {shouldShowSection(awardsAchievements) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaAward />
//               Awards / Achievements
//             </h2>
//             <div className="space-y-2">
//               {awardsAchievements.filter(award => !award.hidden).map((award) => (
//                 <div key={award.id} className="break-inside-avoid">
//                   <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{award.title}</h3>
//                   <p className="text-gray-700 text-[12px] mb-2 flex items-center gap-2">
//                     <span>Issued by: {award.issuer}</span>
//                     {award.url && (
//                       <a target="_blank" href={`${award.url}`} className="font-bold text-gray-700 flex items-center gap-2 hover:text-gray-900">
//                         <FaGlobe /> View Link
//                       </a>
//                     )}
//                   </p>
//                   {award.description && (
//                     <div
//                       className="text-gray-700 text-[12px] leading-relaxed"
//                       dangerouslySetInnerHTML={{ __html: award.description }}
//                     />
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Publications */}
//         {shouldShowSection(publications) && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaBook />
//               Publications
//             </h2>
//             <div className="space-y-2">
//               {publications.filter(pub => !pub.hidden).map((pub) => (
//                 <div key={pub.id} className="break-inside-avoid">
//                   <div className="flex justify-between items-start mb-2">
//                     <div className="flex-1">
//                       <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{pub.title}</h3>
//                       <p className="text-gray-700 text-[12px] mb-1 flex items-center gap-2">
//                         <span>Published by: {pub.publisher}</span>
//                         {pub.url && (
//                           <a target="_blank" href={`${pub.url}`} className="font-bold text-gray-700 flex items-center gap-2 hover:text-gray-900">
//                             <FaGlobe /> View Link
//                           </a>
//                         )}
//                       </p>
//                       {pub.authors && (
//                         <p className="text-gray-600 text-[12px]">
//                           <span className="font-semibold">Authors:</span> {pub.authors}
//                         </p>
//                       )}
//                     </div>
//                     {pub.publicationMonth && pub.publicationYear && (
//                       <p className="text-gray-600 text-[12px]  px-3 py-1 rounded">
//                         Published: {formatMonthYear(pub.publicationMonth, pub.publicationYear, 'long')}
//                       </p>
//                     )}
//                   </div>
//                   {pub.description && (
//                     <div
//                       className="text-gray-700 text-[12px] leading-relaxed mt-2"
//                       dangerouslySetInnerHTML={{ __html: pub.description }}
//                     />
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Interests */}
//         {interests?.length > 0 && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaStar />
//               Professional Interests
//             </h2>
//             <div className="flex flex-wrap gap-2">
//                   {interests.map((interest, idx) => (
//                     <span
//                       key={`interest-${idx}`}
//                       className="text-gray-800 text-[12px]"
//                     >
//                       {interest}
//                     </span>
//                   ))}
//                 </div>
//           </section>
//         )}

//         {/* Languages */}
//         {/* {languages?.length > 0 && (
//           <section className="page-section mt-3">
//             <h2 
//               className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
//               style={{
//                 borderColor: currentColor || "#9CA3AF",
//                 color: currentColor || "#4a4b4c"
//               }}
//             >
//               <FaGlobe />
//               Languages
//             </h2>

//              <div className="flex flex-col gap-1">
//                   {languages.map((language, idx) => (
//                     <div
//                       key={`language-${idx}`}
//                       className="flex items-center justify-between w-full break-inside-avoid"
//                     >
//                       <p className="text-gray-600">
//                         {language || "Unknown"}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//           </section>
//         )} */}
//         {/* Compact Languages Section */}
// {languages?.length > 0 && (
//   <section className="page-section my-2">
//     <h2 
//       className="text-[14px] font-bold mb-3 pb-1 border-b uppercase tracking-wide flex items-center gap-2"
//       style={{
//         borderColor: currentColor || "#9CA3AF",
//         color: currentColor || "#4a4b4c"
//       }}
//     >
//       <FaGlobe className="text-[12px]" />
//       Languages
//     </h2>

//     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
//       {languages.map((language, idx) => (
//         <div
//           key={`language-${idx}`}
//           className="flex items-center justify-between p-2  rounded"
//         >
//           <span className="font-medium text-gray-700 text-[12px]">
//             {language.language}
//           </span>
//           <div className="flex items-center">
//             <div className="flex gap-1">
//               {[...Array(5)].map((_, dotIndex) => (
//                 <div
//                   key={dotIndex}
//                   className={`h-2 w-2 rounded-full ${
//                     dotIndex < getProficiencyDots(language.proficiency) 
//                       ? "bg-green-500" 
//                       : "bg-gray-300"
//                   }`}
//                 />
//               ))}
//             </div>
//             {/* <span className="text-gray-500 text-xs">
//               {language.proficiency}
//             </span> */}
//           </div>
//         </div>
//       ))}
//     </div>
//   </section>
// )}

// </div>
//       </div>
//      </PageBreakHandler>
    
//   );
// };

// export default ProfessionalTemplate;



"use client";
import { 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, 
  FaGraduationCap, FaGlobe, 
  FaCertificate,
  FaFolderOpen,
  FaAward,
  FaBook,
  FaStar
} from "react-icons/fa";
import { 
  formatMonthYear, 
  getLocationText, 
  getProficiencyDots, 
  shouldShowSection 
} from "../../utils/resumeUtils";
import PageBreakHandler from "../template/PageBreakHandler";
import { getPlatformIconObject } from '../../utils/resumeUtils';

const ProfessionalTemplate = ({ data, profileImage, currentFont, currentColor }) => {
  const { 
    personalInfo, 
    profileSummary, 
    projects, 
    workExperience, 
    education, 
    skills, 
    interests,
    socialLinks,
    certificates,
    publications,
    awards,
    achievements,
    awardsAchievements,
    languages 
  } = data;

  // Font classes mapping
  const fontClasses = {
    inter: 'font-inter',
    roboto: 'font-roboto', 
    opensans: 'font-open-sans',
    lato: 'font-lato',
    montserrat: 'font-montserrat',
    poppins: 'font-poppins',
    playfair: 'font-playfair',
    georgia: 'font-georgia',
    times: 'font-times'
  };

  const currentFontClass = fontClasses[currentFont] || 'font-inter';

  return (
    <PageBreakHandler template="professional">
      <div className={`${currentFontClass} font-sans min-h-screen`}>
        
        {/* Header Section */}
        <section className="page-section text-center border-gray-400 p-8">
          <h1 
            className="text-3xl font-bold mb-2 uppercase tracking-wide"
            style={{ color: currentColor || "#414141" }}
          >
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          
          {personalInfo.headline && (
            <p className="text-[14px] text-gray-600 font-medium mb-2">{personalInfo.headline}</p>
          )}
          
          {/* Contact Information */}
          <div className="flex justify-center flex-wrap gap-6 text-[12px] text-gray-600">
            {personalInfo.email && (
              <span className="flex items-center gap-2">
                <FaEnvelope className="text-gray-500" /> 
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-2">
                <FaPhone className="text-gray-500" /> 
                {personalInfo.phone}
              </span>
            )}
            {getLocationText(personalInfo) && (
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-gray-500" /> 
                {getLocationText(personalInfo)}
              </span>
            )}
          </div>

          {/* Social Links */}
          {socialLinks?.filter(link => link.url).length > 0 && (
            <div className="flex justify-center flex-wrap gap-4 mt-3">
              {socialLinks.filter(link => link.url).map((link, i) => (
                <a
                  key={`social-${i}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-[12px] font-medium"
                >
                  {getPlatformIconObject(link.platform)}
                  <span>
                    {link.platform === "Other" ? (link.customName || "Website") : link.platform}
                  </span>
                </a>
              ))}
            </div>
          )}
        </section>

        <div className="px-6">
          {/* Profile Summary */}
          {profileSummary && (
            <section className="page-section my-2">
              <h2 
                className="text-[14px] font-bold mb-2 border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
                style={{
                  borderColor: currentColor || "#9CA3AF",
                  color: currentColor || "#4a4b4c"
                }}
              >
                <FaBriefcase />
                Career Objective
              </h2>
              <div
                className="text-gray-700 text-[12px] leading-relaxed"
                dangerouslySetInnerHTML={{ __html: profileSummary }}
              />
            </section>
          )}

          {/* Work Experience */}
          {shouldShowSection(workExperience) && (
            <section className="page-section my-2">
              <h2 
                className="text-[14px] font-bold mb-3 border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
                style={{
                  borderColor: currentColor || "#9CA3AF",
                  color: currentColor || "#4a4b4c"
                }}
              >
                <FaBriefcase />
                Work Experience
              </h2>
              <div className="space-y-2">
                {workExperience.filter(exp => !exp.hidden).map((exp) => (
                  <div key={exp.id} className="break-inside-avoid page-subsection">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{exp.company}</h3>
                        <p className="text-[13px] text-gray-700 font-medium mb-1">{exp.title}</p>
                        <p className="flex gap-2 text-[12px] text-gray-600">
                          {exp.employmentType && <span>{exp.employmentType}</span>} 
                          {exp.field && <span>{exp.field}</span>}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-600 font-medium text-[12px] px-2 py-1 rounded">
                          {formatMonthYear(exp.startMonth, exp.startYear, 'long')} –{" "}
                          {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endMonth, exp.endYear, 'long')}
                        </p>
                        {exp.location && (
                          <p className="text-gray-500 text-[12px] mt-1 flex items-center justify-end gap-1">
                            <FaMapMarkerAlt className="text-xs" /> {exp.location}
                          </p>
                        )}
                      </div>
                    </div>
                    {exp.description && (
                      <div
                        className="text-gray-700 text-[12px] leading-relaxed mt-2"
                        dangerouslySetInnerHTML={{ __html: exp.description }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills - FIXED LAYOUT */}
          {skills?.length > 0 && (
            <section className="page-section my-2">
              <h2 
                className="text-[14px] font-bold mb-3 border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
                style={{
                  borderColor: currentColor || "#9CA3AF",
                  color: currentColor || "#4a4b4c"
                }}
              >
                Skills
              </h2>
              <div className="space-y-1">
                {skills.map((category, idx) => (
                  <div key={`skill-category-${idx}`} className=" flex items-center gap-1 ">
                    {
                      category.categoryName && (
       <h4 className="font-semibold text-gray-800 text-[12px] mb-1">
                      {category.categoryName.toUpperCase()}:
                    </h4>
                      )
                    }
             
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, i) => (
                        <span
                          key={`skill-${idx}-${i}`}
                          className="text-gray-700 text-[12px]  px-2  rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {shouldShowSection(education) && (
            <section className="page-section my-2">
              <h2 
                className="text-[14px] font-bold mb-3 border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
                style={{
                  borderColor: currentColor || "#9CA3AF",
                  color: currentColor || "#4a4b4c"
                }}
              >
                <FaGraduationCap />
                Education
              </h2>
              <div className="space-y-3">
                {education.filter(edu => !edu.hidden).map((edu) => (
                  <div key={edu.id} className="break-inside-avoid page-subsection">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-[13px] font-medium text-gray-900 mb-1">{edu.course}</h3>
                        {(edu.college || edu.level) && (
                          <p className="text-gray-600 text-[12px] mb-1">
                            {edu.level} {edu.college && ` • ${edu.college}`} 
                          </p>
                        )}
                        {edu.specialisation && (
                          <p className="text-gray-600 text-[12px]">
                            <strong>Specialization:</strong> {edu.specialisation}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-gray-600 font-medium text-[12px]  px-2 py-1 rounded">
                          {formatMonthYear(edu.startMonth, edu.startYear, 'long')} –{" "}
                          {edu.currentlyStudying ? "Present" : formatMonthYear(edu.endMonth, edu.endYear, 'long')}
                        </p>
                        {edu.marks && (
                          <p className="text-gray-500 text-[12px] mt-1">
                            <strong>GPA:</strong> {edu.marks}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Other sections (Projects, Certificates, etc.) yahan continue karein */}
          {/* Projects */}
          {shouldShowSection(projects) && (
            <section className="page-section my-2">
              <h2 
                className="text-[14px] font-bold mb-3 border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
                style={{
                  borderColor: currentColor || "#9CA3AF",
                  color: currentColor || "#4a4b4c"
                }}
              >
                <FaFolderOpen />
                Projects
              </h2>
              <div className="space-y-2">
                {projects.filter(project => !project.hidden).map((project) => (
                  <div key={project.id} className="break-inside-avoid page-subsection">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{project.title}</h3>
                        {project.organization && (
                          <p className="text-gray-700 text-[13px]">{project.organization}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-gray-600 font-medium text-[12px]  px-2 py-1 rounded">
                          {formatMonthYear(project.startMonth, project.startYear, 'long')} –{" "}
                          {project.currentlyWorking ? "Present" : formatMonthYear(project.endMonth, project.endYear, 'long')}
                        </p>
                      </div>
                    </div>
                    {project.url && (
                      <a href={project.url} target="_blank" className="text-blue-600 text-[12px] hover:underline mb-2 flex items-center gap-2 font-medium">
                        <FaGlobe /> View Project
                      </a>
                    )}
                    {project.description && (
                      <div
                        className="text-gray-700 text-[12px] leading-relaxed mb-2"
                        dangerouslySetInnerHTML={{ __html: project.description }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

        {/* Certificates */}
        {shouldShowSection(certificates) && (
          <section className="page-section mt-3">
            <h2 
              className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
              style={{
                borderColor: currentColor || "#4a4b4c",
                color: currentColor || "#4a4b4c"
              }}
            >
              <FaCertificate />
              Certifications
            </h2>
            <div className="space-y-2">
              {certificates.filter(cert => !cert.hidden).map((cert) => (
                <div key={cert.id} className="break-inside-avoid flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{cert.name}</h3>
                    <p className="text-gray-700 text-[12px] mb-2">{cert.authority}</p>
                    {cert.media && (
                      <a
                        href={typeof cert.media === "string" ? cert.media : URL.createObjectURL(cert.media)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[12px] text-gray-700 flex items-center gap-2 hover:text-gray-900"
                      >
                        <FaGlobe /> View Certificate
                      </a>
                    )}
                  </div>
                  {cert.issueDate && (
                    <p className="text-gray-600 text-[12px]  px-3 py-1 rounded">
                      Issued: {cert.issueDate}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Awards & Achievements */}
        {shouldShowSection(awardsAchievements) && (
          <section className="page-section mt-3">
            <h2 
              className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
              style={{
                borderColor: currentColor || "#9CA3AF",
                color: currentColor || "#4a4b4c"
              }}
            >
              <FaAward />
              Awards / Achievements
            </h2>
            <div className="space-y-2">
              {awardsAchievements.filter(award => !award.hidden).map((award) => (
                <div key={award.id} className="break-inside-avoid">
                  <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{award.title}</h3>
                  <p className="text-gray-700 text-[12px] mb-2 flex items-center gap-2">
                    <span>Issued by: {award.issuer}</span>
                    {award.url && (
                      <a target="_blank" href={`${award.url}`} className="font-bold text-gray-700 flex items-center gap-2 hover:text-gray-900">
                        <FaGlobe /> View Link
                      </a>
                    )}
                  </p>
                  {award.description && (
                    <div
                      className="text-gray-700 text-[12px] leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: award.description }}
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Publications */}
        {shouldShowSection(publications) && (
          <section className="page-section mt-3">
            <h2 
              className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
              style={{
                borderColor: currentColor || "#9CA3AF",
                color: currentColor || "#4a4b4c"
              }}
            >
              <FaBook />
              Publications
            </h2>
            <div className="space-y-2">
              {publications.filter(pub => !pub.hidden).map((pub) => (
                <div key={pub.id} className="break-inside-avoid">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="text-[14px] font-semibold text-gray-900 mb-1">{pub.title}</h3>
                      <p className="text-gray-700 text-[12px] mb-1 flex items-center gap-2">
                        <span>Published by: {pub.publisher}</span>
                        {pub.url && (
                          <a target="_blank" href={`${pub.url}`} className="font-bold text-gray-700 flex items-center gap-2 hover:text-gray-900">
                            <FaGlobe /> View Link
                          </a>
                        )}
                      </p>
                      {pub.authors && (
                        <p className="text-gray-600 text-[12px]">
                          <span className="font-semibold">Authors:</span> {pub.authors}
                        </p>
                      )}
                    </div>
                    {pub.publicationMonth && pub.publicationYear && (
                      <p className="text-gray-600 text-[12px]  px-3 py-1 rounded">
                        Published: {formatMonthYear(pub.publicationMonth, pub.publicationYear, 'long')}
                      </p>
                    )}
                  </div>
                  {pub.description && (
                    <div
                      className="text-gray-700 text-[12px] leading-relaxed mt-2"
                      dangerouslySetInnerHTML={{ __html: pub.description }}
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interests */}
        {interests?.length > 0 && (
          <section className="page-section mt-3">
            <h2 
              className="text-[14px] font-bold mb-2  border-b border-gray-400 uppercase tracking-wide flex items-center gap-3"
              style={{
                borderColor: currentColor || "#9CA3AF",
                color: currentColor || "#4a4b4c"
              }}
            >
              <FaStar />
              Professional Interests
            </h2>
            <div className="flex flex-wrap gap-2">
                  {interests.map((interest, idx) => (
                    <span
                      key={`interest-${idx}`}
                      className="text-gray-800 text-[12px]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
          </section>
        )}
          {/* Languages */}
          {languages?.length > 0 && (
            <section className="page-section my-2">
              <h2 
                className="text-[14px] font-bold mb-3 border-b border-gray-400 uppercase tracking-wide flex items-center gap-2"
                style={{
                  borderColor: currentColor || "#9CA3AF",
                  color: currentColor || "#4a4b4c"
                }}
              >
                <FaGlobe className="text-[12px]" />
                Languages
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {languages.map((language, idx) => (
                  <div
                    key={`language-${idx}`}
                    className="flex items-center justify-between p-2  rounded"
                  >
                    <span className="font-medium text-gray-700 text-[12px]">
                      {language.language}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, dotIndex) => (
                          <div
                            key={dotIndex}
                            className={`h-2 w-2 rounded-full ${
                              dotIndex < getProficiencyDots(language.proficiency) 
                                ? "bg-green-500" 
                                : "bg-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </PageBreakHandler>
  );
};

export default ProfessionalTemplate;