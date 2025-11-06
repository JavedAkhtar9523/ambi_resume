

// "use client";
// import { useState, useMemo } from "react";
// import {
//   FiTrash2,
//   FiEye,
//   FiEyeOff,
//   FiChevronDown,
//   FiChevronUp,
//   FiPlus,
// } from "react-icons/fi";
// import { InputWithCount } from "../components/FormInput";

// // profestinal

// const ProfessionalSkillsSection = ({ skills = [], onSkillsUpdate }) => {
//   const [activeCategory, setActiveCategory] = useState(null);
//   const [skillInput, setSkillInput] = useState({});
//   const [showSuggestions, setShowSuggestions] = useState({});
//   const [categoryInput, setCategoryInput] = useState({});
//   const [showCategorySuggestions, setShowCategorySuggestions] = useState({});

//   // ✅ Complete Skill Categories for ALL Professional Fields
//   const skillCategories = {
//     // Technology & IT
//     "Programming Languages": ["JavaScript", "TypeScript", "Python", "Java", "C++", "C#", "Go", "Rust", "Swift", "Kotlin", "PHP", "Ruby", "Scala", "Perl", "R", "Dart", "MATLAB", "HTML", "CSS", "SASS", "LESS", "SQL", "NoSQL", "GraphQL"],
//     "Frontend Development": ["React", "Angular", "Vue.js", "Next.js", "Nuxt.js", "Svelte", "Ember.js", "jQuery", "Redux", "Vuex", "Context API", "Tailwind CSS", "Bootstrap", "Material-UI", "Ant Design", "Webpack", "Vite", "Jest", "Cypress"],
//     "Backend Development": ["Node.js", "Express.js", "Django", "Flask", "Spring Boot", "Laravel", "Ruby on Rails", "ASP.NET", "FastAPI", "NestJS", "GraphQL", "REST APIs", "Microservices", "Serverless", "WebSockets", "Authentication", "OAuth"],
//     "Mobile Development": ["React Native", "Flutter", "iOS Development", "Android Development", "SwiftUI", "Jetpack Compose", "Xamarin", "Ionic", "Mobile UI/UX"],
//     "Database Technologies": ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "SQLite", "Oracle", "SQL Server", "Cassandra", "Firebase", "Database Design", "SQL Optimization", "NoSQL", "ORM", "Prisma", "Sequelize"],
//     "Cloud & DevOps": ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "Ansible", "Jenkins", "GitLab CI", "GitHub Actions", "Linux", "Bash Scripting", "System Administration", "Networking", "Load Balancing", "CI/CD"],
//     "Data Science & AI/ML": ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision", "Data Analysis", "Data Visualization", "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "Tableau", "Power BI", "Big Data", "Spark", "Statistical Analysis", "Predictive Modeling"],
//     "Cybersecurity": ["Network Security", "Application Security", "Cloud Security", "Penetration Testing", "Vulnerability Assessment", "Ethical Hacking", "Security Auditing", "Risk Management", "Cryptography", "Firewalls"],

//     // HR & Management
//     "Human Resources": ["Talent Acquisition", "Recruitment", "Employee Onboarding", "Performance Management", "Compensation & Benefits", "HR Analytics", "Employee Relations", "HR Policies", "Talent Management", "Succession Planning", "HRIS", "Payroll Management", "Workforce Planning", "Employee Engagement", "HR Compliance", "Labor Laws"],
//     "Recruitment & Staffing": ["Sourcing Strategies", "Candidate Screening", "Interviewing", "Job Posting", "Employer Branding", "ATS Management", "Background Verification", "Offer Negotiation", "Headhunting", "Campus Recruitment", "Technical Recruitment", "Executive Search"],

//     // Business & Management
//     "Business Management": ["Strategic Planning", "Business Development", "Market Research", "Competitive Analysis", "Business Strategy", "Corporate Strategy", "Strategic Initiatives", "Growth Strategy", "Business Modeling", "Market Analysis", "Industry Analysis", "SWOT Analysis"],
//     "Project Management": ["Project Planning", "Scope Management", "Time Management", "Cost Management", "Quality Management", "Risk Management", "Stakeholder Management", "Agile PM", "Waterfall Methodology", "Scrum Master", "Project Coordination", "Resource Allocation"],
//     "Product Management": ["Product Strategy", "Product Roadmap", "Product Lifecycle", "Market Research", "Competitive Analysis", "User Stories", "Product Backlog", "Prioritization", "Go-to-Market Strategy", "Product Launch", "A/B Testing", "Customer Development"],
//     // MBA & Business Specializations
//     "Marketing Management": ["Digital Marketing", "Content Marketing", "Social Media Marketing", "SEO/SEM", "Email Marketing", "Marketing Strategy", "Brand Management", "Market Research", "Consumer Behavior", "Marketing Analytics", "Campaign Management", "PR"],
//     "Finance & Accounting": ["Financial Analysis", "Financial Modeling", "Investment Analysis", "Valuation", "Corporate Finance", "Management Accounting", "Financial Reporting", "Budgeting", "Forecasting", "Cash Flow Management", "Risk Management", "Mergers & Acquisitions"],
//     "Sales & Business Development": ["Sales Strategy", "Lead Generation", "Client Acquisition", "Account Management", "Relationship Management", "Negotiation", "Sales Forecasting", "Pipeline Management", "CRM Software", "B2B Sales", "B2C Sales", "Enterprise Sales"],
//     "Operations Management": ["Supply Chain Management", "Logistics", "Inventory Management", "Process Optimization", "Quality Control", "Six Sigma", "Lean Manufacturing", "Production Planning", "Vendor Management", "Procurement", "Operations Strategy"],
//      "Human Management": ["Leadership", "Team Building", "Conflict Resolution","Emotional Intelligence","Employee Engagement","Performance Management","Strategic Communication","People Analytics","Recruitment & Talent Acquisition","Training & Development","Organizational Behavior","Motivation and Mentorship","Delegation and Supervision","Cross-Cultural Management","Change Management","Decision Making under Pressure", "Workplace Ethics and Compliance","Coaching and Feedback","Succession Planning","HR Policy Implementation"],
//     // Design & Creative
//     "Design & UX": ["UI/UX Design", "User Research", "Wireframing", "Prototyping", "Interaction Design", "Visual Design", "Design Systems", "Figma", "Sketch", "Adobe XD", "Illustrator", "Photoshop", "Usability Testing", "Accessibility"],
//     "Digital Marketing": ["SEO", "SEM", "Google Analytics", "Social Media Marketing", "Content Strategy", "Email Marketing", "PPC Advertising", "Conversion Optimization", "Marketing Automation", "Google Ads", "Facebook Ads", "Instagram Marketing"],

//     // Healthcare & Medicine
//     "Healthcare Management": ["Hospital Administration", "Healthcare Operations", "Patient Care Management", "Medical Records", "Healthcare Compliance", "HIPAA", "Healthcare Analytics", "Clinical Operations", "Healthcare Quality", "Patient Safety", "Medical Coding"],
//     "Medical & Clinical": ["Patient Care", "Clinical Research", "Medical Diagnosis", "Treatment Planning", "Medical Documentation", "Pharmaceutical Knowledge", "Laboratory Techniques", "Medical Equipment", "Surgical Procedures"],

//     // Education & Training
//     "Education & Training": ["Curriculum Development", "Instructional Design", "E-Learning", "Training Delivery", "Educational Technology", "Student Assessment", "Classroom Management", "Lesson Planning", "Educational Leadership", "Faculty Development"],

//     // Legal & Compliance
//     "Legal & Compliance": ["Contract Law", "Corporate Law", "Intellectual Property", "Legal Research", "Contract Drafting", "Compliance Management", "Regulatory Affairs", "Risk Assessment", "Corporate Governance", "Data Privacy", "GDPR", "Labour Laws"],

//     // Creative & Media
//     "Content Creation": ["Content Writing", "Copywriting", "Technical Writing", "Blogging", "Script Writing", "Content Strategy", "Editing", "Proofreading", "Creative Writing", "SEO Writing", "Social Media Content"],
//     "Media & Communications": ["Public Relations", "Corporate Communications", "Media Relations", "Crisis Communication", "Internal Communications", "Press Releases", "Speech Writing", "Event Management", "Brand Communication"],

//     // Engineering & Technical
//     "Mechanical Engineering": ["CAD/CAM", "SolidWorks", "AutoCAD", "Product Design", "Thermodynamics", "Fluid Mechanics", "Manufacturing Processes", "Quality Control", "DFMEA", "Prototyping", "Materials Science"],
//     "Electrical Engineering": ["Circuit Design", "PCB Design", "Embedded Systems", "Power Systems", "Control Systems", "Signal Processing", "VLSI", "MATLAB", "Simulink", "Electrical Safety", "IoT"],
//     "Civil Engineering": ["Structural Engineering", "Construction Management", "AutoCAD Civil 3D", "Revit", "Project Estimation", "Site Supervision", "Quality Assurance", "Building Codes", "Infrastructure Planning"],

//     // Soft Skills & Professional
//     "Soft Skills": ["Communication", "Leadership", "Teamwork", "Problem Solving", "Critical Thinking", "Time Management", "Adaptability", "Creativity", "Emotional Intelligence", "Conflict Resolution", "Negotiation", "Presentation"],
//     "Professional Skills": ["Business Communication", "Corporate Etiquette", "Networking", "Career Development", "Personal Branding", "Professional Development", "Executive Presence", "Meeting Management", "Email Etiquette"]
//   };

//   // All available categories for suggestions
//   const allCategories = Object.keys(skillCategories);

//   // ✅ Category Suggestions
//   const getCategorySuggestions = (categoryId, inputValue) => {
//     const query = inputValue.trim().toLowerCase();
//     if (!query) return allCategories.slice(0, 10);
    
//     return allCategories
//       .filter(cat => cat.toLowerCase().includes(query))
//       .slice(0, 8);
//   };

//   // ✅ Skill Suggestions
//   const getSkillSuggestions = (categoryName, inputValue) => {
//     const query = inputValue.trim().toLowerCase();
    
//     const categorySkills = skillCategories[categoryName] || [];
//     const allSkills = Object.values(skillCategories).flat();
//     const uniqueSkills = [...new Set([...categorySkills, ...allSkills])];
    
//     if (!query) {
//       return uniqueSkills.slice(0, 15);
//     } else {
//       return uniqueSkills
//         .filter(skill => skill.toLowerCase().includes(query))
//         .slice(0, 12);
//     }
//   };

//   const addNewCategory = () => {
//     const newCategory = {
//       id: Date.now().toString(),
//       categoryName: "",
//       skills: [],
//       hidden: false,
//     };
//     onSkillsUpdate([...skills, newCategory]);
//     setActiveCategory(newCategory.id);
//   };

//   const updateCategory = (index, updatedCategory) => {
//     const updated = [...skills];
//     updated[index] = { ...updated[index], ...updatedCategory };
//     onSkillsUpdate(updated);
//   };

//   const removeCategory = (index) => {
//     const updated = skills.filter((_, i) => i !== index);
//     onSkillsUpdate(updated);
//   };

//   const toggleCategoryHidden = (index) => {
//     const updated = [...skills];
//     updated[index] = { ...updated[index], hidden: !updated[index].hidden };
//     onSkillsUpdate(updated);
//   };

//   const addSkillToCategory = (categoryIndex, skill) => {
//     if (!skill || !skill.trim()) return;
//     const updated = [...skills];
//     const current = updated[categoryIndex];
//     const exists = current.skills.some(
//       (s) => s.toLowerCase() === skill.trim().toLowerCase()
//     );
//     if (!exists) {
//       current.skills = [...current.skills, skill.trim()];
//       onSkillsUpdate(updated);
//     }
//     setSkillInput((p) => ({ ...p, [current.id]: "" }));
//     setShowSuggestions((p) => ({ ...p, [current.id]: false }));
//   };

//   const removeSkillFromCategory = (categoryIndex, skillToRemove) => {
//     const updated = [...skills];
//     updated[categoryIndex].skills = updated[categoryIndex].skills.filter(
//       (s) => s !== skillToRemove
//     );
//     onSkillsUpdate(updated);
//   };

//   const handleCategorySelect = (categoryIndex, categoryName) => {
//     updateCategory(categoryIndex, { categoryName });
//     setCategoryInput((p) => ({ ...p, [skills[categoryIndex].id]: "" }));
//     setShowCategorySuggestions((p) => ({ ...p, [skills[categoryIndex].id]: false }));
//   };

//   return (
//     <div className="space-y-6">
//       {skills.map((category, index) => {
//         const skillInputValue = skillInput[category.id] || "";
//         const categoryInputValue = categoryInput[category.id] || "";
//         const skillSuggestions = getSkillSuggestions(category.categoryName, skillInputValue);
//         const categorySuggestions = getCategorySuggestions(category.id, categoryInputValue);

//         return (
//           <div
//             key={category.id}
//             className={`relative rounded-2xl border transition-all duration-200 ${
//               category.hidden ? "opacity-50 border-[#3A3A3A]" : "border-[#3A3A3A]"
//             } bg-[#070C11]`}
//           >
//             <div className="flex justify-between items-center p-6">
//               <div className="flex-1">
//                 <h4 className="font-semibold text-lg text-white">
//                   {category.categoryName || "Untitled Category"}
//                 </h4>
//                 {category.skills.length > 0 && (
//                   <p className="text-gray-400 text-[12px] mt-1">
//                     {category.skills.length} skill
//                     {category.skills.length !== 1 ? "s" : ""}
//                   </p>
//                 )}
//               </div>

//               <div className="flex gap-2">
//                 <button
//                   onClick={() =>
//                     setActiveCategory(activeCategory === category.id ? null : category.id)
//                   }
//                   className="text-gray-400 hover:text-white p-2 rounded transition-colors"
//                 >
//                   {activeCategory === category.id ? (
//                     <FiChevronUp className="w-4 h-4" />
//                   ) : (
//                     <FiChevronDown className="w-4 h-4" />
//                   )}
//                 </button>
//                 <button
//                   onClick={() => toggleCategoryHidden(index)}
//                   className="text-gray-400 hover:text-white p-2 rounded transition-colors"
//                 >
//                   {category.hidden ? <FiEye /> : <FiEyeOff />}
//                 </button>
//                 <button
//                   onClick={() => removeCategory(index)}
//                   className="text-red-400 hover:text-red-300 p-2 rounded transition-colors"
//                 >
//                   <FiTrash2 />
//                 </button>
//               </div>
//             </div>

//             {activeCategory === category.id && (
//               <div className="px-6 pb-6 border-t border-[#3A3A3A] pt-4">
//                 {/* ✅ Category Name Input with Suggestions */}
//                 <div className="relative">
//                   <label className="text-sm font-medium text-gray-300 mb-2 block">
//                     Category Name
//                   </label>
//                   <InputWithCount
//                     value={category.categoryName}
//                     onChange={(value) => {
//                       updateCategory(index, { ...category, categoryName: value });
//                       setCategoryInput((p) => ({ ...p, [category.id]: value }));
//                       if (value.length >= 1) {
//                         setShowCategorySuggestions((p) => ({ ...p, [category.id]: true }));
//                       } else {
//                         setShowCategorySuggestions((p) => ({ ...p, [category.id]: false }));
//                       }
//                     }}
//                     placeholder="Type category name..."
//                     showCount={false}
//                     onFocus={() => {
//                       if (category.categoryName.length >= 1) {
//                         setShowCategorySuggestions((p) => ({ ...p, [category.id]: true }));
//                       }
//                     }}
//                     onBlur={() =>
//                       setTimeout(
//                         () => setShowCategorySuggestions((p) => ({ ...p, [category.id]: false })),
//                         200
//                       )
//                     }
//                   />

//                   {/* Category Suggestions */}
//                   {showCategorySuggestions[category.id] && categorySuggestions.length > 0 && (
//                     <div className="absolute left-0 right-0 mt-1 bg-[#0b0f14] border border-[#2a2f35] rounded-lg z-30 max-h-48 overflow-auto">
//                       {categorySuggestions.map((cat, idx) => (
//                         <div
//                           key={idx}
//                           onMouseDown={(e) => {
//                             e.preventDefault();
//                             handleCategorySelect(index, cat);
//                           }}
//                           className="px-3 py-2 text-sm cursor-pointer text-gray-300 hover:bg-[#1b2028]"
//                         >
//                           {cat}
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>

            

//                 {/* ✅ Skills Input with Suggestions */}
//                 <div className="mt-6 relative">
//                   <label className="text-sm font-medium text-gray-300 mb-2 block">
//                     Add Skills (Type to see suggestions)
//                   </label>
//                   <InputWithCount
//                     value={skillInputValue}
//                     onChange={(val) => {
//                       setSkillInput((p) => ({ ...p, [category.id]: val }));
//                       if (val.length >= 1) {
//                         setShowSuggestions((p) => ({ ...p, [category.id]: true }));
//                       } else {
//                         setShowSuggestions((p) => ({ ...p, [category.id]: false }));
//                       }
//                     }}
//                     placeholder="Type a skill and press Enter..."
//                     showCount={false}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === "Tab") {
//                         e.preventDefault();
//                         if (skillSuggestions.length > 0 && skillInputValue.trim()) {
//                           const exactMatch = skillSuggestions.find(
//                             (s) => s.toLowerCase() === skillInputValue.trim().toLowerCase()
//                           );
//                           addSkillToCategory(index, exactMatch || skillInputValue);
//                         } else if (skillInputValue.trim()) {
//                           addSkillToCategory(index, skillInputValue);
//                         }
//                       }
//                     }}
//                     onFocus={() => {
//                       if (skillInputValue.length >= 1) {
//                         setShowSuggestions((p) => ({ ...p, [category.id]: true }));
//                       }
//                     }}
//                     onBlur={() =>
//                       setTimeout(
//                         () => setShowSuggestions((p) => ({ ...p, [category.id]: false })),
//                         200
//                       )
//                     }
//                   />
                  
//                   {/* Skill Suggestions */}
//                   {showSuggestions[category.id] && skillSuggestions.length > 0 && (
//                     <div className="absolute left-0 right-0 mt-1 bg-[#0b0f14] border border-[#2a2f35] rounded-lg z-20 max-h-48 overflow-auto">
//                       {skillSuggestions.map((skill, idx) => {
//                         const isAdded = category.skills.some(
//                           s => s.toLowerCase() === skill.toLowerCase()
//                         );
//                         return (
//                           <div
//                             key={idx}
//                             onMouseDown={(e) => {
//                               e.preventDefault();
//                               if (!isAdded) {
//                                 addSkillToCategory(index, skill);
//                               }
//                             }}
//                             className={`px-3 py-2 text-sm cursor-pointer ${
//                               isAdded
//                                 ? "text-gray-500 bg-[#14181f] cursor-not-allowed"
//                                 : "text-gray-300 hover:bg-[#1b2028]"
//                             }`}
//                           >
//                             {skill}
//                             {isAdded && <span className="text-xs text-gray-500 ml-2">✓ Added</span>}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )}

//                   {/* Quick Skill Picks */}
//                   {category.categoryName && skillCategories[category.categoryName] && (
//                     <div className="mt-4">
//                       <label className="text-sm font-medium text-gray-300 mb-2 block">
//                         Quick Picks for {category.categoryName}
//                       </label>
//                       <div className="flex flex-wrap gap-2">
//                         {skillCategories[category.categoryName].slice(0, 3).map((skill, idx) => {
//                           const isAdded = category.skills.some(
//                             s => s.toLowerCase() === skill.toLowerCase()
//                           );
//                           return (
//                             <button
//                               key={idx}
//                               onClick={() => !isAdded && addSkillToCategory(index, skill)}
//                               disabled={isAdded}
//                               className={`px-3 py-1 rounded-full text-sm ${
//                                 isAdded
//                                   ? "bg-[#1a1d21] text-gray-500 cursor-not-allowed"
//                                   : "bg-[#252729] text-gray-300 hover:bg-[#404A55]"
//                               }`}
//                             >
//                               {skill}
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   )}

//                   {/* Selected Skills */}
//                   {/* <div className="flex flex-wrap gap-2 mt-4">
//                     {category.skills.map((skill, i) => (
//                       <div
//                         key={i}
//                         className="flex items-center gap-2 px-3 py-1 bg-[#252729] text-gray-200 rounded-full text-sm"
//                       >
//                         <span>{skill}</span>
//                         <button
//                           onClick={() => removeSkillFromCategory(index, skill)}
//                           className="text-gray-400 hover:text-red-400"
//                         >
//                           ✕
//                         </button>
//                       </div>
//                     ))}
//                   </div> */}
//                 </div>
//               </div>
//             )}
//           </div>
//         );
//       })}

//       <button
//         onClick={addNewCategory}
//         className="w-full py-4 border-2 border-dashed border-[#3A3A3A] rounded-2xl hover:border-gray-400 flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors"
//       >
//         <FiPlus /> Add Skill Category
//       </button>
//     </div>
//   );
// };

// const ProfessionalInterestsSection = ({ interests = [], onInterestsUpdate }) => {
//   const [interestInput, setInterestInput] = useState("");
//   const [showInterestSuggestions, setShowInterestSuggestions] = useState(false);

// const suggestedInterests = [
//   // Technology & Development
//   "Web Development", "Mobile Development", "Frontend Development", 
//   "Backend Development", "Full Stack Development", "DevOps", 
//   "Cloud Computing", "System Design", "API Development", 
//   "Microservices Architecture", "Serverless Computing", 
//   "Containerization", "Kubernetes", "Docker", "CI/CD", 
//   "Infrastructure as Code", "Site Reliability Engineering",
  
//   // Programming Languages & Frameworks
//   "JavaScript", "TypeScript", "Python", "Java", "C++", "C#", 
//   "Go", "Rust", "Swift", "Kotlin", "PHP", "Ruby", "Scala",
//   "React", "Angular", "Vue.js", "Node.js", "Spring Boot",
//   "Django", "Flask", "Laravel", "Express.js", "Next.js",
  
//   // Data & AI/ML
//   "Data Science", "Machine Learning", "Artificial Intelligence",
//   "Deep Learning", "Natural Language Processing", "Computer Vision",
//   "Data Engineering", "Data Analytics", "Business Intelligence",
//   "Big Data", "Data Visualization", "Predictive Modeling",
//   "Generative AI", "LLMs", "Neural Networks", "Reinforcement Learning",
  
//   // Cybersecurity
//   "Cybersecurity", "Network Security", "Application Security",
//   "Cloud Security", "DevSecOps", "Ethical Hacking", 
//   "Penetration Testing", "Security Auditing", "Cryptography",
//   "Threat Intelligence", "Incident Response", "Risk Management",
  
//   // Design & UX
//   "UI/UX Design", "User Research", "Interaction Design",
//   "Product Design", "Graphic Design", "Motion Design",
//   "Design Systems", "Prototyping", "Usability Testing",
//   "Human-Computer Interaction", "Accessibility Design",
  
//   // Management & Methodology
//   "Project Management", "Product Management", "Agile Methodology",
//   "Scrum", "Kanban", "Lean Development", "Waterfall Methodology",
//   "Team Leadership", "Technical Leadership", "Stakeholder Management",
//   "Strategic Planning", "Risk Management", "Resource Allocation",
  
//   // Innovation & Research
//   "Research & Development", "Innovation Management", 
//   "Technology Forecasting", "Emerging Technologies", 
//   "Quantum Computing", "Blockchain", "Web3", "Cryptocurrency",
//   "IoT", "AR/VR", "Metaverse", "Robotics", "Autonomous Systems",
//   "Biotechnology", "Bioinformatics", "HealthTech", "FinTech", "EdTech",
  
//   // Open Source & Community
//   "Open Source Contributions", "Technical Blogging", 
//   "Open Source Maintenance", "Community Building",
//   "Developer Advocacy", "Tech Evangelism", "Mentoring",
//   "Teaching", "Knowledge Sharing", "Public Speaking",
//   "Conference Speaking", "Workshop Facilitation",
  
//   // Entrepreneurship & Business
//   "Entrepreneurship", "Startups", "Venture Capital",
//   "Business Development", "Digital Transformation",
//   "E-commerce", "SaaS", "B2B Solutions", "B2C Solutions",
//   "Market Research", "Competitive Analysis",
  
//   // Creative & Content
//   "Technical Writing", "Content Creation", "Video Production",
//   "Podcasting", "Documentation", "Technical Illustration",
//   "Brand Development", "Marketing Strategy", "Social Media Marketing",
//   "SEO Optimization", "Growth Hacking",
  
//   // Quality & Testing
//   "Software Testing", "Test Automation", "Quality Assurance",
//   "Performance Testing", "Security Testing", "Load Testing",
//   "Test Driven Development", "Behavior Driven Development",
  
//   // Hardware & Embedded
//   "Embedded Systems", "Firmware Development", "Hardware Design",
//   "PCB Design", "IoT Devices", "Robotics Programming",
//   "Sensor Networks", "Edge Computing",
  
//   // Databases & Storage
//   "Database Design", "SQL", "NoSQL", "Database Optimization",
//   "Data Warehousing", "Data Governance", "Data Migration",
  
//   // Networking & Infrastructure
//   "Network Engineering", "System Administration", "Cloud Architecture",
//   "Data Center Management", "Load Balancing", "Content Delivery Networks",
  
//   // Specialized Domains
//   "Game Development", "Audio Programming", "Graphics Programming",
//   "Compiler Design", "Operating Systems", "Distributed Systems",
//   "Real-time Systems", "High Frequency Trading", "Scientific Computing",
  
//   // Professional Development
//   "Career Growth", "Skill Development", "Certification Pursuits",
//   "Industry Trends", "Professional Networking", "Conference Attendance",
//   "Online Courses", "Higher Education", "Research Publications"
// ];

//   // ✅ Filter logic: Only show after typing minimum 1 character
//   const filteredInterestSuggestions = useMemo(() => {
//     const q = interestInput.trim().toLowerCase();
//     if (q.length < 1) return []; // don't show until user types something
    
//     const allCandidates = Array.from(new Set([...suggestedInterests, ...interests]));
//     const filtered = allCandidates.filter((i) => 
//       i.toLowerCase().includes(q) && 
//       !interests.some(existing => existing.toLowerCase() === i.toLowerCase())
//     );
    
//     return filtered.length ? filtered : suggestedInterests.filter(i => 
//       !interests.some(existing => existing.toLowerCase() === i.toLowerCase())
//     );
//   }, [interestInput, interests]);

//   const addInterest = (val) => {
//     if (!val || !val.trim()) return;
//     const v = val.trim();
//     const exists = interests.some((it) => it.toLowerCase() === v.toLowerCase());
//     if (!exists) {
//       onInterestsUpdate([...interests, v]);
//     }
//     setInterestInput("");
//     setShowInterestSuggestions(false);
//   };

//   const removeInterest = (index) => {
//     const updated = interests.filter((_, i) => i !== index);
//     onInterestsUpdate(updated);
//   };

//   return (
//     <div className="bg-[#070C11] rounded-2xl p-6 border border-[#3A3A3A] relative">
//       {/* <h4 className="font-semibold text-lg text-white mb-4">
//         Professional Interests
//       </h4> */}

//       <p className="text-gray-400 text-sm mb-4">
//         Add your professional interests (type or select from suggestions)
//       </p>

//       <div className="relative">
//         <InputWithCount
//           value={interestInput}
//           onChange={(val) => {
//             setInterestInput(val);
//             if (val.length >= 1) setShowInterestSuggestions(true);
//             else setShowInterestSuggestions(false);
//           }}
//           placeholder="Type an interest and press Enter..."
//           showCount={false}
//           onKeyDown={(e) => {
//             if (e.key === "Enter" || e.key === "Tab") {
//               e.preventDefault();
//               if (filteredInterestSuggestions.length > 0 && interestInput.trim()) {
//                 const exactMatch = filteredInterestSuggestions.find(
//                   (i) => i.toLowerCase() === interestInput.trim().toLowerCase()
//                 );
//                 addInterest(exactMatch || interestInput);
//               } else if (interestInput.trim()) {
//                 addInterest(interestInput);
//               }
//             }
//           }}
//           onFocus={() => {
//             if (interestInput.length >= 1) setShowInterestSuggestions(true);
//           }}
//           onBlur={() => setTimeout(() => setShowInterestSuggestions(false), 150)}
//         />

//         {/* ✅ Suggestions appear only after typing */}
//         {showInterestSuggestions && filteredInterestSuggestions.length > 0 && (
//           <div className="absolute mt-2 bg-[#0b0f14] border border-[#2a2f35] rounded-lg max-h-48 custom-scroll overflow-auto z-30 w-full pe-3">
//             {filteredInterestSuggestions.map((interest, idx) => {
//               const isAdded = interests.some(
//                 (i) => i.toLowerCase() === interest.toLowerCase()
//               );
//               return (
//                 <div
//                   key={idx}
//                   onMouseDown={(e) => {
//                     e.preventDefault();
//                     if (!isAdded) addInterest(interest);
//                   }}
//                   className={`px-3 py-2 text-sm cursor-pointer ${
//                     isAdded
//                       ? "text-gray-500 bg-[#14181f] cursor-not-allowed"
//                       : "text-gray-300 hover:bg-[#1b2028]"
//                   }`}
//                 >
//                   {interest}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* ✅ Display selected interests */}
//       <div className="flex flex-wrap gap-2 mt-4">
//         {interests.map((interest, i) => (
//           <div
//             key={i}
//             className="flex items-center gap-2 px-3 py-1 bg-[#252729] text-gray-200 rounded-full text-sm"
//           >
//             <span>{interest}</span>
//             <button
//               onClick={() => removeInterest(i)}
//               className="text-gray-400 hover:text-red-400"
//             >
//               ✕
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* ✅ Quick Picks for Interests */}
//       <div className="mt-4">
//         <label className="font-medium text-gray-300 mb-2 block">
//           Popular Interests
//         </label>
//         <div className="flex flex-wrap gap-2">
//           {suggestedInterests.slice(0, 3).map((interest, i) => {
//             const isAdded = interests.some(i => i.toLowerCase() === interest.toLowerCase());
//             return (
//               <button
//                 key={i}
//                 onClick={() => !isAdded && addInterest(interest)}
//                 disabled={isAdded}
//                 className={`px-3 py-1 rounded-full text-sm ${
//                   isAdded
//                     ? 'bg-[#1a1d21] text-gray-500 cursor-not-allowed'
//                     : 'bg-[#252729] text-gray-300 hover:bg-[#404A55]'
//                 }`}
//               >
//                 {interest}
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };
// // professional languages
// const ProfessionalLanguagesSection = ({ languages = [], onLanguagesUpdate }) => {
//   const [langInput, setLangInput] = useState("");
//   const [showLangSuggestions, setShowLangSuggestions] = useState(false);

 
//   const allIndianLanguages = [
//  // Official Languages of India (22 Scheduled Languages)
//   "Assamese", "Bengali", "Bodo", "Dogri", "Gujarati", "Hindi", "Kannada", 
//   "Kashmiri", "Konkani", "Maithili", "Malayalam", "Manipuri", "Marathi", 
//   "Nepali", "Odia", "Punjabi", "Sanskrit", "Santali", "Sindhi", "Tamil", 
//   "Telugu", "Urdu",
  
//   // Other Major Indian Languages
//   "English", "Rajasthani", "Bhojpuri", "Haryanvi", "Chhattisgarhi", "Tulu",
//   "Mizo", "Khasi", "Garo", "Kokborok", "Awadhi", "Magahi", "Kumaoni", 
//   "Garhwali", "Khandeshi", "Kurukh", "Saurashtra", "Mundari", "Ho",
//   "Kui", "Kashmiri", "Kodava", "Meitei", "Mishing", "Nicobarese",
//   ];

//   // ✅ Filter logic: Only show after typing minimum 1 character
//   const filteredSuggestions = useMemo(() => {
//     const q = langInput.trim().toLowerCase();
//     if (q.length < 1) return []; // don’t show until user types something
//     const filtered = allIndianLanguages.filter((l) =>
//       l.toLowerCase().includes(q)
//     );
//     return filtered.length ? filtered : allIndianLanguages;
//   }, [langInput]);

//   // ✅ Add language and close suggestions
//   const addLanguage = (val) => {
//     if (!val.trim()) return;
//     const v = val.trim();
//     const exists = languages.some((l) => l.toLowerCase() === v.toLowerCase());
//     if (!exists) onLanguagesUpdate([...languages, v]);
//     setLangInput("");
//     setShowLangSuggestions(false); // close after adding
//   };

//   // ✅ Remove language
//   const removeLanguage = (index) => {
//     onLanguagesUpdate(languages.filter((_, i) => i !== index));
//   };

//   return (
//     <div className="bg-[#070C11] rounded-2xl p-6 border border-[#3A3A3A] relative ">
//       {/* <h4 className="font-semibold text-lg text-white mb-4">Languages</h4> */}
//       <p className="text-gray-400 text-sm mb-4">
//         Add your known languages (type or select from suggestions)
//       </p>
//       <div className="relative">
//        <InputWithCount
//         value={langInput}
//         onChange={(val) => {
//           setLangInput(val);
//           if (val.length >= 1) setShowLangSuggestions(true);
//           else setShowLangSuggestions(false); // hide if input cleared
//         }}
//         placeholder="Type a language..."
//         showCount={false}
//         onKeyDown={(e) => {
//           if (e.key === "Enter" || e.key === "Tab") {
//             e.preventDefault();
//             if (filteredSuggestions.length > 0 && langInput.trim()) {
//               // if there’s a suggestion typed fully
//               const exactMatch = filteredSuggestions.find(
//                 (l) =>
//                   l.toLowerCase() === langInput.trim().toLowerCase()
//               );
//               addLanguage(exactMatch || langInput);
//             }
//           }
//         }}
//         onFocus={() => {
//           if (langInput.length >= 1) setShowLangSuggestions(true);
//         }}
//         onBlur={() => setTimeout(() => setShowLangSuggestions(false), 150)}
//       />

//       {/* ✅ Suggestions appear only after typing */}
//       {showLangSuggestions && filteredSuggestions.length > 0 && (
//         <div className="absolute mt-2 bg-[#0b0f14] border custom-scroll border-[#2a2f35] rounded-lg max-h-48  z-30 w-full pe-3">
//           {filteredSuggestions.map((lang, idx) => {
//             const isAdded = languages.some(
//               (l) => l.toLowerCase() === lang.toLowerCase()
//             );
//             return (
//               <div
//                 key={idx}
//                 onMouseDown={(e) => {
//                   e.preventDefault();
//                   if (!isAdded) addLanguage(lang);
//                 }}
//                 className={`px-3 py-2 text-sm cursor-pointer ${
//                   isAdded
//                     ? "text-gray-500 bg-[#14181f] cursor-not-allowed"
//                     : "text-gray-300 hover:bg-[#1b2028]"
//                 }`}
//               >
//                 {lang}
//               </div>
//             );
//           })}
//         </div>
//       )}

//       </div>
     
//       {/* ✅ Display selected languages */}
//       <div className="flex flex-wrap gap-2 mt-4">
//         {languages.map((lang, i) => (
//           <div
//             key={i}
//             className="flex items-center gap-2 px-3 py-1 bg-[#252729] text-gray-200 rounded-full text-sm"
//           >
//             <span>{lang}</span>
//             <button
//               onClick={() => removeLanguage(i)}
//               className="text-gray-400 hover:text-red-400"
//             >
//               ✕
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* ✅ Quick Picks */}
//       <div className="mt-4">
//         <label className="font-medium text-gray-300 mb-2 block">
//           Quick Picks
//         </label>
//         <div className="flex flex-wrap gap-2">
//           {allIndianLanguages.slice(0, 3).map((lang, i) => (
//             <button
//               key={i}
//               onClick={() => addLanguage(lang)}
//               className="px-3 py-1 bg-[#252729] text-gray-300 rounded-full hover:bg-[#404A55] text-sm"
//             >
//               {lang}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };


// /* -------------------------------------------------------------------------- */
// /*                         🔹 MAIN COMBINED COMPONENT                         */
// /* -------------------------------------------------------------------------- */
// const ProfessionalSkillsInterestsSection = ({
//   skills = [],
//   interests = [],
//   languages = [],
//   onSkillsUpdate,
//   onInterestsUpdate,
//   onLanguagesUpdate,
// }) => {
//   return (
//     <div className="space-y-8">
//       <div>
//         <h3 className="text-xl font-semibold text-white mb-4">
//           Professional Skills
//         </h3>
//         <ProfessionalSkillsSection skills={skills} onSkillsUpdate={onSkillsUpdate} />
//       </div>

//       <div>
//         <h3 className="text-xl font-semibold text-white mb-4">
//           Professional Interests
//         </h3>
//         <ProfessionalInterestsSection
//           interests={interests}
//           onInterestsUpdate={onInterestsUpdate}
//         />
//       </div>

//       <div>
//         <h3 className="text-xl font-semibold text-white mb-4">Languages</h3>
//         <ProfessionalLanguagesSection
//           languages={languages}
//           onLanguagesUpdate={onLanguagesUpdate}
//         />
//       </div>
//     </div>
//   );
// };

// export default ProfessionalSkillsInterestsSection;




"use client";
import { useState, useMemo } from "react";
import {
  FiTrash2,
  FiEye,
  FiEyeOff,
  FiChevronDown,
  FiChevronUp,
  FiPlus,
} from "react-icons/fi";
import { InputWithCount } from "../components/FormInput";
import SelectField from "../components/FormSelect";
import { getProficiencyDots } from "../utils/resumeUtils";

// profestinal

const ProfessionalSkillsSection = ({ skills = [], onSkillsUpdate }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [skillInput, setSkillInput] = useState({});
  const [showSuggestions, setShowSuggestions] = useState({});
  const [categoryInput, setCategoryInput] = useState({});
  const [showCategorySuggestions, setShowCategorySuggestions] = useState({});

  // ✅ Complete Skill Categories for ALL Professional Fields
  const skillCategories = {
    // Technology & IT
    "Programming Languages": ["JavaScript", "TypeScript", "Python", "Java", "C++", "C#", "Go", "Rust", "Swift", "Kotlin", "PHP", "Ruby", "Scala", "Perl", "R", "Dart", "MATLAB", "HTML", "CSS", "SASS", "LESS", "SQL", "NoSQL", "GraphQL"],
    "Frontend Development": ["React", "Angular", "Vue.js", "Next.js", "Nuxt.js", "Svelte", "Ember.js", "jQuery", "Redux", "Vuex", "Context API", "Tailwind CSS", "Bootstrap", "Material-UI", "Ant Design", "Webpack", "Vite", "Jest", "Cypress"],
    "Backend Development": ["Node.js", "Express.js", "Django", "Flask", "Spring Boot", "Laravel", "Ruby on Rails", "ASP.NET", "FastAPI", "NestJS", "GraphQL", "REST APIs", "Microservices", "Serverless", "WebSockets", "Authentication", "OAuth"],
    "Mobile Development": ["React Native", "Flutter", "iOS Development", "Android Development", "SwiftUI", "Jetpack Compose", "Xamarin", "Ionic", "Mobile UI/UX"],
    "Database Technologies": ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "SQLite", "Oracle", "SQL Server", "Cassandra", "Firebase", "Database Design", "SQL Optimization", "NoSQL", "ORM", "Prisma", "Sequelize"],
    "Cloud & DevOps": ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "Ansible", "Jenkins", "GitLab CI", "GitHub Actions", "Linux", "Bash Scripting", "System Administration", "Networking", "Load Balancing", "CI/CD"],
    "Data Science & AI/ML": ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision", "Data Analysis", "Data Visualization", "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "Tableau", "Power BI", "Big Data", "Spark", "Statistical Analysis", "Predictive Modeling"],
    "Cybersecurity": ["Network Security", "Application Security", "Cloud Security", "Penetration Testing", "Vulnerability Assessment", "Ethical Hacking", "Security Auditing", "Risk Management", "Cryptography", "Firewalls"],

    // HR & Management
    "Human Resources": ["Talent Acquisition", "Recruitment", "Employee Onboarding", "Performance Management", "Compensation & Benefits", "HR Analytics", "Employee Relations", "HR Policies", "Talent Management", "Succession Planning", "HRIS", "Payroll Management", "Workforce Planning", "Employee Engagement", "HR Compliance", "Labor Laws"],
    "Recruitment & Staffing": ["Sourcing Strategies", "Candidate Screening", "Interviewing", "Job Posting", "Employer Branding", "ATS Management", "Background Verification", "Offer Negotiation", "Headhunting", "Campus Recruitment", "Technical Recruitment", "Executive Search"],

    // Business & Management
    "Business Management": ["Strategic Planning", "Business Development", "Market Research", "Competitive Analysis", "Business Strategy", "Corporate Strategy", "Strategic Initiatives", "Growth Strategy", "Business Modeling", "Market Analysis", "Industry Analysis", "SWOT Analysis"],
    "Project Management": ["Project Planning", "Scope Management", "Time Management", "Cost Management", "Quality Management", "Risk Management", "Stakeholder Management", "Agile PM", "Waterfall Methodology", "Scrum Master", "Project Coordination", "Resource Allocation"],
    "Product Management": ["Product Strategy", "Product Roadmap", "Product Lifecycle", "Market Research", "Competitive Analysis", "User Stories", "Product Backlog", "Prioritization", "Go-to-Market Strategy", "Product Launch", "A/B Testing", "Customer Development"],
    // MBA & Business Specializations
    "Marketing Management": ["Digital Marketing", "Content Marketing", "Social Media Marketing", "SEO/SEM", "Email Marketing", "Marketing Strategy", "Brand Management", "Market Research", "Consumer Behavior", "Marketing Analytics", "Campaign Management", "PR"],
    "Finance & Accounting": ["Financial Analysis", "Financial Modeling", "Investment Analysis", "Valuation", "Corporate Finance", "Management Accounting", "Financial Reporting", "Budgeting", "Forecasting", "Cash Flow Management", "Risk Management", "Mergers & Acquisitions"],
    "Sales & Business Development": ["Sales Strategy", "Lead Generation", "Client Acquisition", "Account Management", "Relationship Management", "Negotiation", "Sales Forecasting", "Pipeline Management", "CRM Software", "B2B Sales", "B2C Sales", "Enterprise Sales"],
    "Operations Management": ["Supply Chain Management", "Logistics", "Inventory Management", "Process Optimization", "Quality Control", "Six Sigma", "Lean Manufacturing", "Production Planning", "Vendor Management", "Procurement", "Operations Strategy"],
     "Human Management": ["Leadership", "Team Building", "Conflict Resolution","Emotional Intelligence","Employee Engagement","Performance Management","Strategic Communication","People Analytics","Recruitment & Talent Acquisition","Training & Development","Organizational Behavior","Motivation and Mentorship","Delegation and Supervision","Cross-Cultural Management","Change Management","Decision Making under Pressure", "Workplace Ethics and Compliance","Coaching and Feedback","Succession Planning","HR Policy Implementation"],
    // Design & Creative
    "Design & UX": ["UI/UX Design", "User Research", "Wireframing", "Prototyping", "Interaction Design", "Visual Design", "Design Systems", "Figma", "Sketch", "Adobe XD", "Illustrator", "Photoshop", "Usability Testing", "Accessibility"],
    "Digital Marketing": ["SEO", "SEM", "Google Analytics", "Social Media Marketing", "Content Strategy", "Email Marketing", "PPC Advertising", "Conversion Optimization", "Marketing Automation", "Google Ads", "Facebook Ads", "Instagram Marketing"],

    // Healthcare & Medicine
    "Healthcare Management": ["Hospital Administration", "Healthcare Operations", "Patient Care Management", "Medical Records", "Healthcare Compliance", "HIPAA", "Healthcare Analytics", "Clinical Operations", "Healthcare Quality", "Patient Safety", "Medical Coding"],
    "Medical & Clinical": ["Patient Care", "Clinical Research", "Medical Diagnosis", "Treatment Planning", "Medical Documentation", "Pharmaceutical Knowledge", "Laboratory Techniques", "Medical Equipment", "Surgical Procedures"],

    // Education & Training
    "Education & Training": ["Curriculum Development", "Instructional Design", "E-Learning", "Training Delivery", "Educational Technology", "Student Assessment", "Classroom Management", "Lesson Planning", "Educational Leadership", "Faculty Development"],

    // Legal & Compliance
    "Legal & Compliance": ["Contract Law", "Corporate Law", "Intellectual Property", "Legal Research", "Contract Drafting", "Compliance Management", "Regulatory Affairs", "Risk Assessment", "Corporate Governance", "Data Privacy", "GDPR", "Labour Laws"],

    // Creative & Media
    "Content Creation": ["Content Writing", "Copywriting", "Technical Writing", "Blogging", "Script Writing", "Content Strategy", "Editing", "Proofreading", "Creative Writing", "SEO Writing", "Social Media Content"],
    "Media & Communications": ["Public Relations", "Corporate Communications", "Media Relations", "Crisis Communication", "Internal Communications", "Press Releases", "Speech Writing", "Event Management", "Brand Communication"],

    // Engineering & Technical
    "Mechanical Engineering": ["CAD/CAM", "SolidWorks", "AutoCAD", "Product Design", "Thermodynamics", "Fluid Mechanics", "Manufacturing Processes", "Quality Control", "DFMEA", "Prototyping", "Materials Science"],
    "Electrical Engineering": ["Circuit Design", "PCB Design", "Embedded Systems", "Power Systems", "Control Systems", "Signal Processing", "VLSI", "MATLAB", "Simulink", "Electrical Safety", "IoT"],
    "Civil Engineering": ["Structural Engineering", "Construction Management", "AutoCAD Civil 3D", "Revit", "Project Estimation", "Site Supervision", "Quality Assurance", "Building Codes", "Infrastructure Planning"],

    // Soft Skills & Professional
    "Soft Skills": ["Communication", "Leadership", "Teamwork", "Problem Solving", "Critical Thinking", "Time Management", "Adaptability", "Creativity", "Emotional Intelligence", "Conflict Resolution", "Negotiation", "Presentation"],
    "Professional Skills": ["Business Communication", "Corporate Etiquette", "Networking", "Career Development", "Personal Branding", "Professional Development", "Executive Presence", "Meeting Management", "Email Etiquette"]
  };

  // All available categories for suggestions
  const allCategories = Object.keys(skillCategories);

  // ✅ Category Suggestions
  const getCategorySuggestions = (categoryId, inputValue) => {
    const query = inputValue.trim().toLowerCase();
    if (!query) return allCategories.slice(0, 10);
    
    return allCategories
      .filter(cat => cat.toLowerCase().includes(query))
      .slice(0, 8);
  };

  // ✅ Skill Suggestions
  const getSkillSuggestions = (categoryName, inputValue) => {
    const query = inputValue.trim().toLowerCase();
    
    const categorySkills = skillCategories[categoryName] || [];
    const allSkills = Object.values(skillCategories).flat();
    const uniqueSkills = [...new Set([...categorySkills, ...allSkills])];
    
    if (!query) {
      return uniqueSkills.slice(0, 15);
    } else {
      return uniqueSkills
        .filter(skill => skill.toLowerCase().includes(query))
        .slice(0, 12);
    }
  };

  const addNewCategory = () => {
    const newCategory = {
      id: Date.now().toString(),
      categoryName: "",
      skills: [],
      hidden: false,
    };
    onSkillsUpdate([...skills, newCategory]);
    setActiveCategory(newCategory.id);
  };

  const updateCategory = (index, updatedCategory) => {
    const updated = [...skills];
    updated[index] = { ...updated[index], ...updatedCategory };
    onSkillsUpdate(updated);
  };

  const removeCategory = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    onSkillsUpdate(updated);
  };

  const toggleCategoryHidden = (index) => {
    const updated = [...skills];
    updated[index] = { ...updated[index], hidden: !updated[index].hidden };
    onSkillsUpdate(updated);
  };

  const addSkillToCategory = (categoryIndex, skill) => {
    if (!skill || !skill.trim()) return;
    const updated = [...skills];
    const current = updated[categoryIndex];
    const exists = current.skills.some(
      (s) => s.toLowerCase() === skill.trim().toLowerCase()
    );
    if (!exists) {
      current.skills = [...current.skills, skill.trim()];
      onSkillsUpdate(updated);
    }
    setSkillInput((p) => ({ ...p, [current.id]: "" }));
    setShowSuggestions((p) => ({ ...p, [current.id]: false }));
  };

  const removeSkillFromCategory = (categoryIndex, skillToRemove) => {
    const updated = [...skills];
    updated[categoryIndex].skills = updated[categoryIndex].skills.filter(
      (s) => s !== skillToRemove
    );
    onSkillsUpdate(updated);
  };

  const handleCategorySelect = (categoryIndex, categoryName) => {
    updateCategory(categoryIndex, { categoryName });
    setCategoryInput((p) => ({ ...p, [skills[categoryIndex].id]: "" }));
    setShowCategorySuggestions((p) => ({ ...p, [skills[categoryIndex].id]: false }));
  };

  return (
    <div className="space-y-6">
      {skills.map((category, index) => {
        const skillInputValue = skillInput[category.id] || "";
        const categoryInputValue = categoryInput[category.id] || "";
        const skillSuggestions = getSkillSuggestions(category.categoryName, skillInputValue);
        const categorySuggestions = getCategorySuggestions(category.id, categoryInputValue);

        return (
          <div
            key={category.id}
            className={`relative rounded-2xl border transition-all duration-200 ${
              category.hidden ? "opacity-50 border-[#3A3A3A]" : "border-[#3A3A3A]"
            } bg-[#070C11]`}
          >
            <div className="flex justify-between items-center p-6">
              <div className="flex-1">
                <h4 className="font-semibold text-lg text-white">
                  {category.categoryName || "Untitled Category"}
                </h4>
                {category.skills.length > 0 && (
                  <p className="text-gray-400 text-[12px] mt-1">
                    {category.skills.length} skill
                    {category.skills.length !== 1 ? "s" : ""}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setActiveCategory(activeCategory === category.id ? null : category.id)
                  }
                  className="text-gray-400 hover:text-white p-2 rounded transition-colors"
                >
                  {activeCategory === category.id ? (
                    <FiChevronUp className="w-4 h-4" />
                  ) : (
                    <FiChevronDown className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => toggleCategoryHidden(index)}
                  className="text-gray-400 hover:text-white p-2 rounded transition-colors"
                >
                  {category.hidden ? <FiEye /> : <FiEyeOff />}
                </button>
                <button
                  onClick={() => removeCategory(index)}
                  className="text-red-400 hover:text-red-300 p-2 rounded transition-colors"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            {activeCategory === category.id && (
              <div className="px-6 pb-6 border-t border-[#3A3A3A] pt-4">
                {/* ✅ Category Name Input with Suggestions */}
                <div className="relative">
                  <label className="text-sm font-medium text-gray-300 mb-2 block">
                    Technical Skills
                  </label>
                  <InputWithCount
                    value={category.categoryName}
                    onChange={(value) => {
                      updateCategory(index, { ...category, categoryName: value });
                      setCategoryInput((p) => ({ ...p, [category.id]: value }));
                      if (value.length >= 1) {
                        setShowCategorySuggestions((p) => ({ ...p, [category.id]: true }));
                      } else {
                        setShowCategorySuggestions((p) => ({ ...p, [category.id]: false }));
                      }
                    }}
                    placeholder="Type category name..."
                    showCount={false}
                    onFocus={() => {
                      if (category.categoryName.length >= 1) {
                        setShowCategorySuggestions((p) => ({ ...p, [category.id]: true }));
                      }
                    }}
                    onBlur={() =>
                      setTimeout(
                        () => setShowCategorySuggestions((p) => ({ ...p, [category.id]: false })),
                        200
                      )
                    }
                  />

                  {/* Category Suggestions */}
                  {showCategorySuggestions[category.id] && categorySuggestions.length > 0 && (
                    <div className="absolute left-0 right-0 mt-1 bg-[#0b0f14] border border-[#2a2f35] rounded-lg z-30 max-h-48 overflow-auto">
                      {categorySuggestions.map((cat, idx) => (
                        <div
                          key={idx}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleCategorySelect(index, cat);
                          }}
                          className="px-3 py-2 text-sm cursor-pointer text-gray-300 hover:bg-[#1b2028]"
                        >
                          {cat}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

            

                {/* ✅ Skills Input with Suggestions */}
                <div className="mt-6 relative">
                  <label className="text-sm font-medium text-gray-300 mb-2 block">
                    Soft Skills
                  </label>
                  <InputWithCount
                    value={skillInputValue}
                    onChange={(val) => {
                      setSkillInput((p) => ({ ...p, [category.id]: val }));
                      if (val.length >= 1) {
                        setShowSuggestions((p) => ({ ...p, [category.id]: true }));
                      } else {
                        setShowSuggestions((p) => ({ ...p, [category.id]: false }));
                      }
                    }}
                    placeholder="Type a skill and press Enter..."
                    showCount={false}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === "Tab") {
                        e.preventDefault();
                        if (skillSuggestions.length > 0 && skillInputValue.trim()) {
                          const exactMatch = skillSuggestions.find(
                            (s) => s.toLowerCase() === skillInputValue.trim().toLowerCase()
                          );
                          addSkillToCategory(index, exactMatch || skillInputValue);
                        } else if (skillInputValue.trim()) {
                          addSkillToCategory(index, skillInputValue);
                        }
                      }
                    }}
                    onFocus={() => {
                      if (skillInputValue.length >= 1) {
                        setShowSuggestions((p) => ({ ...p, [category.id]: true }));
                      }
                    }}
                    onBlur={() =>
                      setTimeout(
                        () => setShowSuggestions((p) => ({ ...p, [category.id]: false })),
                        200
                      )
                    }
                  />
                  
                  {/* Skill Suggestions */}
                  {showSuggestions[category.id] && skillSuggestions.length > 0 && (
                    <div className="absolute left-0 right-0 mt-1 bg-[#0b0f14] border border-[#2a2f35] rounded-lg z-20 max-h-48 overflow-auto">
                      {skillSuggestions.map((skill, idx) => {
                        const isAdded = category.skills.some(
                          s => s.toLowerCase() === skill.toLowerCase()
                        );
                        return (
                          <div
                            key={idx}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              if (!isAdded) {
                                addSkillToCategory(index, skill);
                              }
                            }}
                            className={`px-3 py-2 text-sm cursor-pointer ${
                              isAdded
                                ? "text-gray-500 bg-[#14181f] cursor-not-allowed"
                                : "text-gray-300 hover:bg-[#1b2028]"
                            }`}
                          >
                            {skill}
                            {isAdded && <span className="text-xs text-gray-500 ml-2">✓ Added</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Quick Skill Picks */}
                  {category.categoryName && skillCategories[category.categoryName] && (
                    <div className="mt-4">
                      <label className="text-sm font-medium text-gray-300 mb-2 block">
                        Quick Picks for {category.categoryName}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {skillCategories[category.categoryName].slice(0, 3).map((skill, idx) => {
                          const isAdded = category.skills.some(
                            s => s.toLowerCase() === skill.toLowerCase()
                          );
                          return (
                            <button
                              key={idx}
                              onClick={() => !isAdded && addSkillToCategory(index, skill)}
                              disabled={isAdded}
                              className={`px-3 py-1 rounded-full text-sm ${
                                isAdded
                                  ? "bg-[#1a1d21] text-gray-500 cursor-not-allowed"
                                  : "bg-[#252729] text-gray-300 hover:bg-[#404A55]"
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Selected Skills */}
                  {/* <div className="flex flex-wrap gap-2 mt-4">
                    {category.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-3 py-1 bg-[#252729] text-gray-200 rounded-full text-sm"
                      >
                        <span>{skill}</span>
                        <button
                          onClick={() => removeSkillFromCategory(index, skill)}
                          className="text-gray-400 hover:text-red-400"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div> */}
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button
        onClick={addNewCategory}
        className="w-full py-4 border-2 border-dashed border-[#3A3A3A] rounded-2xl hover:border-gray-400 flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors"
      >
        <FiPlus /> Add Skill Category
      </button>
    </div>
  );
};

const ProfessionalInterestsSection = ({ interests = [], onInterestsUpdate }) => {
  const [interestInput, setInterestInput] = useState("");
  const [showInterestSuggestions, setShowInterestSuggestions] = useState(false);

const suggestedInterests = [
  // Technology & Development
  "Web Development", "Mobile Development", "Frontend Development", 
  "Backend Development", "Full Stack Development", "DevOps", 
  "Cloud Computing", "System Design", "API Development", 
  "Microservices Architecture", "Serverless Computing", 
  "Containerization", "Kubernetes", "Docker", "CI/CD", 
  "Infrastructure as Code", "Site Reliability Engineering",
  
  // Programming Languages & Frameworks
  "JavaScript", "TypeScript", "Python", "Java", "C++", "C#", 
  "Go", "Rust", "Swift", "Kotlin", "PHP", "Ruby", "Scala",
  "React", "Angular", "Vue.js", "Node.js", "Spring Boot",
  "Django", "Flask", "Laravel", "Express.js", "Next.js",
  
  // Data & AI/ML
  "Data Science", "Machine Learning", "Artificial Intelligence",
  "Deep Learning", "Natural Language Processing", "Computer Vision",
  "Data Engineering", "Data Analytics", "Business Intelligence",
  "Big Data", "Data Visualization", "Predictive Modeling",
  "Generative AI", "LLMs", "Neural Networks", "Reinforcement Learning",
  
  // Cybersecurity
  "Cybersecurity", "Network Security", "Application Security",
  "Cloud Security", "DevSecOps", "Ethical Hacking", 
  "Penetration Testing", "Security Auditing", "Cryptography",
  "Threat Intelligence", "Incident Response", "Risk Management",
  
  // Design & UX
  "UI/UX Design", "User Research", "Interaction Design",
  "Product Design", "Graphic Design", "Motion Design",
  "Design Systems", "Prototyping", "Usability Testing",
  "Human-Computer Interaction", "Accessibility Design",
  
  // Management & Methodology
  "Project Management", "Product Management", "Agile Methodology",
  "Scrum", "Kanban", "Lean Development", "Waterfall Methodology",
  "Team Leadership", "Technical Leadership", "Stakeholder Management",
  "Strategic Planning", "Risk Management", "Resource Allocation",
  
  // Innovation & Research
  "Research & Development", "Innovation Management", 
  "Technology Forecasting", "Emerging Technologies", 
  "Quantum Computing", "Blockchain", "Web3", "Cryptocurrency",
  "IoT", "AR/VR", "Metaverse", "Robotics", "Autonomous Systems",
  "Biotechnology", "Bioinformatics", "HealthTech", "FinTech", "EdTech",
  
  // Open Source & Community
  "Open Source Contributions", "Technical Blogging", 
  "Open Source Maintenance", "Community Building",
  "Developer Advocacy", "Tech Evangelism", "Mentoring",
  "Teaching", "Knowledge Sharing", "Public Speaking",
  "Conference Speaking", "Workshop Facilitation",
  
  // Entrepreneurship & Business
  "Entrepreneurship", "Startups", "Venture Capital",
  "Business Development", "Digital Transformation",
  "E-commerce", "SaaS", "B2B Solutions", "B2C Solutions",
  "Market Research", "Competitive Analysis",
  
  // Creative & Content
  "Technical Writing", "Content Creation", "Video Production",
  "Podcasting", "Documentation", "Technical Illustration",
  "Brand Development", "Marketing Strategy", "Social Media Marketing",
  "SEO Optimization", "Growth Hacking",
  
  // Quality & Testing
  "Software Testing", "Test Automation", "Quality Assurance",
  "Performance Testing", "Security Testing", "Load Testing",
  "Test Driven Development", "Behavior Driven Development",
  
  // Hardware & Embedded
  "Embedded Systems", "Firmware Development", "Hardware Design",
  "PCB Design", "IoT Devices", "Robotics Programming",
  "Sensor Networks", "Edge Computing",
  
  // Databases & Storage
  "Database Design", "SQL", "NoSQL", "Database Optimization",
  "Data Warehousing", "Data Governance", "Data Migration",
  
  // Networking & Infrastructure
  "Network Engineering", "System Administration", "Cloud Architecture",
  "Data Center Management", "Load Balancing", "Content Delivery Networks",
  
  // Specialized Domains
  "Game Development", "Audio Programming", "Graphics Programming",
  "Compiler Design", "Operating Systems", "Distributed Systems",
  "Real-time Systems", "High Frequency Trading", "Scientific Computing",
  
  // Professional Development
  "Career Growth", "Skill Development", "Certification Pursuits",
  "Industry Trends", "Professional Networking", "Conference Attendance",
  "Online Courses", "Higher Education", "Research Publications"
];

  // ✅ Filter logic: Only show after typing minimum 1 character
  const filteredInterestSuggestions = useMemo(() => {
    const q = interestInput.trim().toLowerCase();
    if (q.length < 1) return []; // don't show until user types something
    
    const allCandidates = Array.from(new Set([...suggestedInterests, ...interests]));
    const filtered = allCandidates.filter((i) => 
      i.toLowerCase().includes(q) && 
      !interests.some(existing => existing.toLowerCase() === i.toLowerCase())
    );
    
    return filtered.length ? filtered : suggestedInterests.filter(i => 
      !interests.some(existing => existing.toLowerCase() === i.toLowerCase())
    );
  }, [interestInput, interests]);

  const addInterest = (val) => {
    if (!val || !val.trim()) return;
    const v = val.trim();
    const exists = interests.some((it) => it.toLowerCase() === v.toLowerCase());
    if (!exists) {
      onInterestsUpdate([...interests, v]);
    }
    setInterestInput("");
    setShowInterestSuggestions(false);
  };

  const removeInterest = (index) => {
    const updated = interests.filter((_, i) => i !== index);
    onInterestsUpdate(updated);
  };

  return (
    <div className="bg-[#070C11] rounded-2xl p-6 border border-[#3A3A3A] relative">
      {/* <h4 className="font-semibold text-lg text-white mb-4">
        Professional Interests
      </h4> */}

      <p className="text-gray-400 text-sm mb-4">
        Add your professional interests (type or select from suggestions)
      </p>

      <div className="relative">
        <InputWithCount
          value={interestInput}
          onChange={(val) => {
            setInterestInput(val);
            if (val.length >= 1) setShowInterestSuggestions(true);
            else setShowInterestSuggestions(false);
          }}
          placeholder="Type an interest and press Enter..."
          showCount={false}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === "Tab") {
              e.preventDefault();
              if (filteredInterestSuggestions.length > 0 && interestInput.trim()) {
                const exactMatch = filteredInterestSuggestions.find(
                  (i) => i.toLowerCase() === interestInput.trim().toLowerCase()
                );
                addInterest(exactMatch || interestInput);
              } else if (interestInput.trim()) {
                addInterest(interestInput);
              }
            }
          }}
          onFocus={() => {
            if (interestInput.length >= 1) setShowInterestSuggestions(true);
          }}
          onBlur={() => setTimeout(() => setShowInterestSuggestions(false), 150)}
        />

        {/* ✅ Suggestions appear only after typing */}
        {showInterestSuggestions && filteredInterestSuggestions.length > 0 && (
          <div className="absolute mt-2 bg-[#0b0f14] border border-[#2a2f35] rounded-lg max-h-48 custom-scroll overflow-auto z-30 w-full pe-3">
            {filteredInterestSuggestions.map((interest, idx) => {
              const isAdded = interests.some(
                (i) => i.toLowerCase() === interest.toLowerCase()
              );
              return (
                <div
                  key={idx}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    if (!isAdded) addInterest(interest);
                  }}
                  className={`px-3 py-2 text-sm cursor-pointer ${
                    isAdded
                      ? "text-gray-500 bg-[#14181f] cursor-not-allowed"
                      : "text-gray-300 hover:bg-[#1b2028]"
                  }`}
                >
                  {interest}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ✅ Display selected interests */}
      <div className="flex flex-wrap gap-2 mt-4">
        {interests.map((interest, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-3 py-1 bg-[#252729] text-gray-200 rounded-full text-sm"
          >
            <span>{interest}</span>
            <button
              onClick={() => removeInterest(i)}
              className="text-gray-400 hover:text-red-400"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* ✅ Quick Picks for Interests */}
      <div className="mt-4">
        <label className="font-medium text-gray-300 mb-2 block">
          Popular Interests
        </label>
        <div className="flex flex-wrap gap-2">
          {suggestedInterests.slice(0, 3).map((interest, i) => {
            const isAdded = interests.some(i => i.toLowerCase() === interest.toLowerCase());
            return (
              <button
                key={i}
                onClick={() => !isAdded && addInterest(interest)}
                disabled={isAdded}
                className={`px-3 py-1 rounded-full text-sm ${
                  isAdded
                    ? 'bg-[#1a1d21] text-gray-500 cursor-not-allowed'
                    : 'bg-[#252729] text-gray-300 hover:bg-[#404A55]'
                }`}
              >
                {interest}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
// professional languages
// const ProfessionalLanguagesSection = ({ languages = [], onLanguagesUpdate }) => {
//   const [langInput, setLangInput] = useState("");
//   const [showLangSuggestions, setShowLangSuggestions] = useState(false);
// const proficiencyOptions = [
//   { label: "Beginner", value: "beginner" },
//   { label: "Intermediate", value: "intermediate" },
//   { label: "Advanced", value: "advanced" },
//   { label: "Native", value: "native" },
// ];

 
//   const allIndianLanguages = [
//  // Official Languages of India (22 Scheduled Languages)
//   "Assamese", "Bengali", "Bodo", "Dogri", "Gujarati", "Hindi", "Kannada", 
//   "Kashmiri", "Konkani", "Maithili", "Malayalam", "Manipuri", "Marathi", 
//   "Nepali", "Odia", "Punjabi", "Sanskrit", "Santali", "Sindhi", "Tamil", 
//   "Telugu", "Urdu",
  
//   // Other Major Indian Languages
//   "English", "Rajasthani", "Bhojpuri", "Haryanvi", "Chhattisgarhi", "Tulu",
//   "Mizo", "Khasi", "Garo", "Kokborok", "Awadhi", "Magahi", "Kumaoni", 
//   "Garhwali", "Khandeshi", "Kurukh", "Saurashtra", "Mundari", "Ho",
//   "Kui", "Kashmiri", "Kodava", "Meitei", "Mishing", "Nicobarese",
//   ];

//   // ✅ Filter logic: Only show after typing minimum 1 character
//   const filteredSuggestions = useMemo(() => {
//     const q = langInput.trim().toLowerCase();
//     if (q.length < 1) return []; // don’t show until user types something
//     const filtered = allIndianLanguages.filter((l) =>
//       l.toLowerCase().includes(q)
//     );
//     return filtered.length ? filtered : allIndianLanguages;
//   }, [langInput]);

//   // ✅ Add language and close suggestions
//   const addLanguage = (val) => {
//     if (!val.trim()) return;
//     const v = val.trim();
//     const exists = languages.some((l) => l.toLowerCase() === v.toLowerCase());
//     if (!exists) onLanguagesUpdate([...languages, v]);
//     setLangInput("");
//     setShowLangSuggestions(false); // close after adding
//   };

//   // ✅ Remove language
//   const removeLanguage = (index) => {
//     onLanguagesUpdate(languages.filter((_, i) => i !== index));
//   };

//   return (
//     <div className="bg-[#070C11] rounded-2xl p-6 border border-[#3A3A3A] relative ">
//       {/* <h4 className="font-semibold text-lg text-white mb-4">Languages</h4> */}
//       <p className="text-gray-400 text-sm mb-4">
//         Add your known languages (type or select from suggestions)
//       </p>
//       <div className="relative">
//         <div>
//  <InputWithCount
//         value={langInput}
//         onChange={(val) => {
//           setLangInput(val);
//           if (val.length >= 1) setShowLangSuggestions(true);
//           else setShowLangSuggestions(false); // hide if input cleared
//         }}
//         placeholder="Type a language..."
//         showCount={false}
//         onKeyDown={(e) => {
//           if (e.key === "Enter" || e.key === "Tab") {
//             e.preventDefault();
//             if (filteredSuggestions.length > 0 && langInput.trim()) {
//               // if there’s a suggestion typed fully
//               const exactMatch = filteredSuggestions.find(
//                 (l) =>
//                   l.toLowerCase() === langInput.trim().toLowerCase()
//               );
//               addLanguage(exactMatch || langInput);
//             }
//           }
//         }}
//         onFocus={() => {
//           if (langInput.length >= 1) setShowLangSuggestions(true);
//         }}
//         onBlur={() => setTimeout(() => setShowLangSuggestions(false), 150)}
//       />

//       {/* ✅ Suggestions appear only after typing */}
//       {showLangSuggestions && filteredSuggestions.length > 0 && (
//         <div className="absolute mt-2 bg-[#0b0f14] border custom-scroll border-[#2a2f35] rounded-lg max-h-48  z-30 w-full pe-3">
//           {filteredSuggestions.map((lang, idx) => {
//             const isAdded = languages.some(
//               (l) => l.toLowerCase() === lang.toLowerCase()
//             );
//             return (
//               <div
//                 key={idx}
//                 onMouseDown={(e) => {
//                   e.preventDefault();
//                   if (!isAdded) addLanguage(lang);
//                 }}
//                 className={`px-3 py-2 text-sm cursor-pointer ${
//                   isAdded
//                     ? "text-gray-500 bg-[#14181f] cursor-not-allowed"
//                     : "text-gray-300 hover:bg-[#1b2028]"
//                 }`}
//               >
//                 {lang}
//               </div>
//             );
//           })}
//         </div>
//       )}

//         </div>
//          <div className="w-full md:w-48">
//           <SelectField
//             // label="Proficiency"
//             options={proficiencyOptions}
//             value={proficiency}
//             onChange={(e) => setProficiency(e.target.value)}
//           />
//         </div>
      
//       </div>
     
//       {/* ✅ Display selected languages */}
//       <div className="flex flex-wrap gap-2 mt-4">
//         {languages.map((lang, i) => (
//           <div
//             key={i}
//             className="flex items-center gap-2 px-3 py-1 bg-[#252729] text-gray-200 rounded-full text-sm"
//           >
//             <span>{lang}</span>
//             <button
//               onClick={() => removeLanguage(i)}
//               className="text-gray-400 hover:text-red-400"
//             >
//               ✕
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* ✅ Quick Picks */}
//       <div className="mt-4">
//         <label className="font-medium text-gray-300 mb-2 block">
//           Quick Picks
//         </label>
//         <div className="flex flex-wrap gap-2">
//           {allIndianLanguages.slice(0, 3).map((lang, i) => (
//             <button
//               key={i}
//               onClick={() => addLanguage(lang)}
//               className="px-3 py-1 bg-[#252729] text-gray-300 rounded-full hover:bg-[#404A55] text-sm"
//             >
//               {lang}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// professional languages
const ProfessionalLanguagesSection = ({ languages = [], onLanguagesUpdate }) => {
  const [langInput, setLangInput] = useState("");
  const [showLangSuggestions, setShowLangSuggestions] = useState(false);
  const [proficiency, setProficiency] = useState("intermediate"); // default proficiency

  const proficiencyOptions = [
    { label: "Beginner", value: "beginner" },
    { label: "Intermediate", value: "intermediate" },
    { label: "Advanced", value: "advanced" },
    { label: "Native", value: "native" },
  ];

  const allIndianLanguages = [
    // Official Languages of India (22 Scheduled Languages)
    "Assamese", "Bengali", "Bodo", "Dogri", "Gujarati", "Hindi", "Kannada", 
    "Kashmiri", "Konkani", "Maithili", "Malayalam", "Manipuri", "Marathi", 
    "Nepali", "Odia", "Punjabi", "Sanskrit", "Santali", "Sindhi", "Tamil", 
    "Telugu", "Urdu",
    
    // Other Major Indian Languages
    "English", "Rajasthani", "Bhojpuri", "Haryanvi", "Chhattisgarhi", "Tulu",
    "Mizo", "Khasi", "Garo", "Kokborok", "Awadhi", "Magahi", "Kumaoni", 
    "Garhwali", "Khandeshi", "Kurukh", "Saurashtra", "Mundari", "Kashmiri", "Kodava", "Meitei", "Mishing", "Nicobarese",
  ];

  // Filter logic
  const filteredSuggestions = useMemo(() => {
    const q = langInput.trim().toLowerCase();
    if (q.length < 1) return [];
    const filtered = allIndianLanguages.filter((l) =>
      l.toLowerCase().includes(q)
    );
    return filtered.length ? filtered : allIndianLanguages;
  }, [langInput]);

  // Add language with proficiency
  const addLanguage = (val) => {
    if (!val.trim()) return;
    const v = val.trim();
    const exists = languages.some((l) => l.language.toLowerCase() === v.toLowerCase());
    if (!exists) {
      onLanguagesUpdate([
        ...languages, 
        { 
          language: v, 
          proficiency: proficiency 
        }
      ]);
    }
    setLangInput("");
    setShowLangSuggestions(false);
  };

  // Remove language
  const removeLanguage = (index) => {
    onLanguagesUpdate(languages.filter((_, i) => i !== index));
  };

  // Update proficiency for existing language
  const updateProficiency = (index, newProficiency) => {
    const updatedLanguages = languages.map((lang, i) => 
      i === index ? { ...lang, proficiency: newProficiency } : lang
    );
    onLanguagesUpdate(updatedLanguages);
  };

  return (
    <div className="bg-[#070C11] rounded-2xl p-6 border border-[#3A3A3A] relative">
      <h4 className="font-semibold text-lg text-white mb-4">Languages</h4>
      <p className="text-gray-400 text-sm mb-4">
        Add languages and specify your proficiency level
      </p>
      
      {/* Input and Proficiency Selection */}
      {/* <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="flex-1 w-full overflow-hidden">
          <InputWithCount
            value={langInput}
            onChange={(val) => {
              setLangInput(val);
              if (val.length >= 1) setShowLangSuggestions(true);
              else setShowLangSuggestions(false);
            }}
            placeholder="Type a language..."
            showCount={false}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === "Tab") {
                e.preventDefault();
                if (filteredSuggestions.length > 0 && langInput.trim()) {
                  const exactMatch = filteredSuggestions.find(
                    (l) => l.toLowerCase() === langInput.trim().toLowerCase()
                  );
                  addLanguage(exactMatch || langInput);
                }
              }
            }}
            onFocus={() => {
              if (langInput.length >= 1) setShowLangSuggestions(true);
            }}
            onBlur={() => setTimeout(() => setShowLangSuggestions(false), 150)}
          />

         
          {showLangSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute mt-1 bg-[#211d1d]  border border-[#2a2f35] rounded-lg max-h-48  overflow-y-auto w-full z-50">
              {filteredSuggestions.map((lang, idx) => {
                const isAdded = languages.some(
                  (l) => l.language.toLowerCase() === lang.toLowerCase()
                );
                return (
                  <div
                    key={idx}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      if (!isAdded) addLanguage(lang);
                    }}
                    className={`px-3 py-2 text-sm cursor-pointer ${
                      isAdded
                        ? "text-gray-500 bg-[#14181f] cursor-not-allowed"
                        : "text-gray-300 hover:bg-[#1b2028]"
                    }`}
                  >
                    {lang}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex-1 ">
          <SelectField
          selectCless="!py-4"
            // label="Proficiency Level"
            options={proficiencyOptions}
            value={proficiency}
            onChange={(e) => setProficiency(e.target.value)}
          />
        </div>
      </div> */}

{/* Input and Proficiency Selection */}
<div className="flex flex-col md:flex-row gap-4 mb-4">
  {/* Language Input (wrapped in relative for suggestions) */}
  <div className="flex-1 w-full relative">
    <InputWithCount
      value={langInput}
      onChange={(val) => {
        setLangInput(val);
        setShowLangSuggestions(val.length >= 1);
      }}
      placeholder="Type a language..."
      showCount={false}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === "Tab") {
          e.preventDefault();
          if (filteredSuggestions.length > 0 && langInput.trim()) {
            const exactMatch = filteredSuggestions.find(
              (l) => l.toLowerCase() === langInput.trim().toLowerCase()
            );
            addLanguage(exactMatch || langInput);
          }
        }
      }}
      onFocus={() => {
        if (langInput.length >= 1) setShowLangSuggestions(true);
      }}
      onBlur={() => setTimeout(() => setShowLangSuggestions(false), 150)}
    />

    {/* Suggestions (now properly aligned under input only) */}
    {showLangSuggestions && filteredSuggestions.length > 0 && (
      <div className="absolute left-0 right-0 mt-1 bg-[#070C11] custom-scroll border border-[#2a2f35] rounded-lg max-h-48 overflow-y-auto z-50">
        {filteredSuggestions.map((lang, idx) => {
          const isAdded = languages.some(
            (l) => l.language.toLowerCase() === lang.toLowerCase()
          );
          return (
            <div
              key={idx}
              onMouseDown={(e) => {
                e.preventDefault();
                if (!isAdded) addLanguage(lang);
              }}
              className={`px-3 py-2 text-sm cursor-pointer ${
                isAdded
                  ? "text-gray-500 bg-[#14181f] cursor-not-allowed"
                  : "text-gray-300 hover:bg-[#1b2028]"
              }`}
            >
              {lang}
            </div>
          );
        })}
      </div>
    )}
  </div>

  {/* Proficiency Dropdown */}
  <div className="flex-1">
    <SelectField
      selectCless="!py-4"
      options={proficiencyOptions}
      value={proficiency}
      onChange={(e) => setProficiency(e.target.value)}
    />
  </div>
</div>

      {/* Display Selected Languages with Proficiency */}
      <div className="space-y-3 mt-4">
        {languages.map((lang, i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border border-[#3A3A3A]"
          >
            <div className="flex items-center gap-3 mb-2 sm:mb-0">
              <span className="text-white font-medium text-sm">{lang.language}</span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, dotIndex) => (
                  <div
                    key={dotIndex}
                    className={`h-2 w-2 rounded-full ${
                      dotIndex < getProficiencyDots(lang.proficiency) 
                        ? "bg-blue-500" 
                        : "bg-gray-600"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-400 text-xs capitalize">
                ({lang.proficiency})
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <select
                value={lang.proficiency}
                onChange={(e) => updateProficiency(i, e.target.value)}
                className="bg-[#1a1d21] border border-[#3A3A3A] text-white text-xs rounded px-2 py-1"
              >
                {proficiencyOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              
              <button
                onClick={() => removeLanguage(i)}
                className="text-gray-400 hover:text-red-400 text-sm"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Picks */}
      <div className="mt-6">
        <label className="font-medium text-gray-300 mb-3 block text-sm">
          Quick Add Common Languages
        </label>
        <div className="flex flex-wrap gap-2">
          {["English", "Hindi", "Bengali", "Tamil", "Telugu", "Marathi"].map((lang, i) => (
            <button
              key={i}
              onClick={() => addLanguage(lang)}
              disabled={languages.some(l => l.language.toLowerCase() === lang.toLowerCase())}
              className="px-3 py-1 bg-[#252729] text-gray-300 rounded-full hover:bg-[#404A55] disabled:opacity-50 disabled:cursor-not-allowed text-xs transition-colors"
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                         🔹 MAIN COMBINED COMPONENT                         */
/* -------------------------------------------------------------------------- */
const ProfessionalSkillsInterestsSection = ({
  skills = [],
  interests = [],
  languages = [],
  onSkillsUpdate,
  onInterestsUpdate,
  onLanguagesUpdate,
}) => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold text-white mb-4">
          Professional Skills
        </h3>
        <ProfessionalSkillsSection skills={skills} onSkillsUpdate={onSkillsUpdate} />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-white mb-4">
          Professional Interests
        </h3>
        <ProfessionalInterestsSection
          interests={interests}
          onInterestsUpdate={onInterestsUpdate}
        />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-white mb-4">Languages</h3>
        <ProfessionalLanguagesSection
          languages={languages}
          onLanguagesUpdate={onLanguagesUpdate}
        />
      </div>
    </div>
  );
};

export default ProfessionalSkillsInterestsSection;