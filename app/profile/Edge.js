// "use client";
// import React, { useState } from "react";
// import { Buttonborder } from "../components/Button";
// import { useSelector } from "react-redux";
// import { IoFilterOutline, IoLockClosedOutline } from "react-icons/io5";
// import { GoBook } from "react-icons/go";
// import { MdMenuBook } from "react-icons/md";
// import {
//   FaUserGraduate,
//   FaFileAlt,
//   FaStar,
//   FaChevronRight,
// } from "react-icons/fa";
// import { HiOutlineStar } from "react-icons/hi2";
// import { useRouter } from "next/navigation";

// export default function Edge({ user }) {
//   const currentUser = useSelector((state) => state.users?.currentUser);
//   const router = useRouter();
//   const [activeTab, setActiveTab] = useState("premium");
//   const [hoveredService, setHoveredService] = useState(null);

//   const tabs = [
//     { id: "overview", label: "Overview", icon: FaUserGraduate },
//     { id: "skills", label: "Skills", icon: FaStar },
//     { id: "project", label: "Projects", icon: FaFileAlt },
//     { id: "premium", label: "Premium Services", icon: IoFilterOutline },
//   ];

//   const premiumServices = [
//     {
//       id: 1,
//       title: "Premium Courses",
//       desc: "Industry-curated learning paths",
//       hoverDesc: [
//         "50+ Expert-led Courses",
//         "Career-focused Content",
//         "Certification Included",
//         "Lifetime Access",
//       ],
//       tag: "Most Popular",
//       action: "Explore Now",
//       Icon: GoBook,
//       type: "course",
//     },
//     {
//       id: 2,
//       title: "Resume Building",
//       desc: "ATS-optimized resume creation",
//       hoverDesc: [
//         "AI Resume Score",
//         "Keyword Optimization",
//         "Preview Before Export",
//       ],
//       tag: "Limited Access",
//       action: "Preview",
//       Icon: MdMenuBook,
//       type: "resume",
//     },
//     {
//       id: 3,
//       title: "Mentor Support",
//       desc: "1-on-1 guidance from professionals",
//       hoverDesc: ["Industry Experts", "Weekly Sessions", "Custom Roadmaps"],
//       tag: "Coming Soon",
//       action: "Explore Mentorship",
//       Icon: FaUserGraduate,
//       type: "mentor",
//       disabled: true,
//     },
//   ];

//   const handleAction = (service) => {
//     if (service.disabled) return; // prevent navigation
//     if (service.type === "mentor") router.push("/mentor-support");
//     else if (service.type === "course") router.push("/courses");
//     else if (service.type === "resume") router.push("/resume-builder");
//   };

//   return (
//     <div className="bg-[#0D0D10] text-white min-h-screen p-8 relative">
//       {/* Tabs Header */}
//       <div className="flex justify-between items-center border-b border-gray-700 pb-6 flex-wrap gap-3">
//         <div className="flex flex-wrap gap-3">
//           {tabs.map((tab) => (
//             <Buttonborder
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               icon={tab.icon}
//               name={tab.label}
//               classNameborder={`bg-transparent capitalize border rounded-3xl px-3 py-1 transition ${
//                 activeTab === tab.id
//                   ? "text-white font-semibold border-[#0013E3]"
//                   : "text-gray-400 hover:text-white hover:border-[#0013E3]"
//               }`}
//             />
//           ))}
//         </div>
//         <Buttonborder name="Filter" icon={IoFilterOutline} />
//       </div>

//       {/* Premium Services */}
//       {activeTab === "premium" && (
//         <div className="mt-10 space-y-6">
//           {premiumServices.map((service, index) => {
//             const isHovered = hoveredService === service.id;
//             return (
//               <div
//                 key={service.id}
//                 onMouseEnter={() => setHoveredService(service.id)}
//                 onMouseLeave={() => setHoveredService(null)}
//                 className={`relative border border-gray-800 bg-[#14151A] rounded-xl p-6 transition-all duration-300 group 
//                 hover:border-[#2A2B32] hover:bg-[#1A1B22] 
//                 ${service.disabled ? "opacity-60 " : "cursor-pointer"}`}
//               >
//                 {/* Lock Overlay for Disabled */}
//                 {service.disabled && (
//                   <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center rounded-xl">
//                     <div className="flex flex-col items-center">
//                       <IoLockClosedOutline className="text-2xl text-gray-300 mb-1" />
//                       <span className="text-xs text-gray-400">Coming Soon</span>
//                     </div>
//                   </div>
//                 )}

//                 {/* Card Header */}
//                 <div className="flex justify-between items-start">
//                   <div className="flex items-center gap-3">
//                     <service.Icon className="text-3xl text-[#0013E3]" />
//                     <div>
//                       <h3 className="text-lg font-semibold flex items-center gap-2">
//                         <span className="text-gray-500 text-sm">
//                           {String(index + 1).padStart(2, "0")}
//                         </span>
//                         {service.title}
//                       </h3>
//                       <p className="text-gray-400 text-sm">{service.desc}</p>
//                     </div>
//                   </div>

//                   <div className="flex flex-col items-end gap-2">
//                     <span className="text-xs border border-gray-600 px-2 py-0.5 rounded-md text-gray-400">
//                       {service.tag}
//                     </span>
//                     <FaChevronRight className="text-gray-500" />
//                   </div>
//                 </div>

//                 {/* Hover Details */}
//                 {isHovered && !service.disabled && (
//                   <div className="mt-4 transition-all duration-300 ease-in-out animate-fadeIn">
//                     <ul className="list-disc grid-cols-1 md:grid-cols-2 list-inside text-sm text-gray-300 space-y-1">
//                       {service.hoverDesc.map((point, i) => (
//                         <li key={i}>{point}</li>
//                       ))}
//                     </ul>

//                     {/* Conditional Buttons */}
//                     {service.type === "course" && (
//                       <div className="mt-4">
//                         <Buttonborder
//                           name="Explore Now"
//                           classNameborder="!bg-white !text-black !font-semibold"
//                           onClick={() => handleAction(service)}
//                         />
//                       </div>
//                     )}

//                     {service.type === "resume" && (
//                       <div className="mt-4 text-gray-400 text-sm italic">
//                         Hover to preview (no button available)
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             );
//           })}

//           {/* Notify Section */}
//           <div className="border border-gray-800 bg-[#14151A] rounded-xl p-5 flex gap-3 items-center">
//             <HiOutlineStar className="text-yellow-400 text-xl" />
//             <div>
//               <h3 className="text-sm text-gray-400">
//                 More premium services in Pipeline
//               </h3>
//               <p className="text-gray-500 text-xs mt-1">
//                 We're building something special. Additional career-boosting
//                 services will be revealed soon. Be the first to know when they
//                 launch.
//               </p>
//             </div>
//             <Buttonborder name="Notify Me" />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



"use client";
import React, { useState } from "react";
import { Buttonborder } from "../components/Button";
import { useSelector } from "react-redux";
import { IoFilterOutline, IoLockClosedOutline } from "react-icons/io5";
import { GoBook } from "react-icons/go";
import { MdMenuBook } from "react-icons/md";
import {
  FaUserGraduate,
  FaFileAlt,
  FaStar,
  FaChevronRight,
} from "react-icons/fa";
import { HiOutlineStar } from "react-icons/hi2";
import { useRouter } from "next/navigation";
import  SkillsSection from './SkillProfile';
import ProfileSkillSection from "./ProfileSkillSection";
import ProjectSection from './ProjectSection';
import ResumeCVSection from "./ResumeCVSection";
import { FaRegAddressCard } from "react-icons/fa";

export default function Edge({ user }) {
  const currentUser = useSelector((state) => state.users?.currentUser);
  const isOwner = currentUser?.id === user?.id;
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("overview");
  const [hoveredService, setHoveredService] = useState(null);

  const tabs = [
    { id: "overview", label: "Overview", icon: FaUserGraduate },
    { id: "skills", label: "Skills", icon: FaStar },
    { id: "projects", label: "Projects", icon: FaFileAlt },
    { id: "premium", label: "Premium Services", icon: IoFilterOutline },
    { id: "resume", label: "Resume", icon: FaRegAddressCard },
  ];

  const premiumServices = [
    {
      id: 1,
      title: "Premium Courses",
      desc: "Industry-curated learning paths",
      hoverDesc: [
        "50+ Expert-led Courses",
        "Career-focused Content",
        "Certification Included",
        "Lifetime Access",
      ],
      tag: "Most Popular",
      action: "Explore Now",
      Icon: GoBook,
      type: "course",
    },
    {
      id: 2,
      title: "Resume Building",
      desc: "ATS-optimized resume creation",
      hoverDesc: [
        "AI Resume Score",
        "Keyword Optimization",
        "Preview Before Export",
      ],
      tag: "Limited Access",
      action: "Preview",
      Icon: MdMenuBook,
      type: "resume",
    },
    {
      id: 3,
      title: "Mentor Support",
      desc: "1-on-1 guidance from professionals",
      hoverDesc: [
        "Personalized Career Guidance",
        "Industry Expert Sessions",
        "Career Path Planning"
      ],
      tag: "Premium",
      action: "Coming Soon",
      disabled: true,
      type: "mentor",
    },
  ];

  const handleAction = (service) => {
    if (service.disabled) return;
    if (service.type === "mentor") router.push("/mentor-support");
    else if (service.type === "course") router.push("/courses");
    else if (service.type === "resume") router.push("/resume-builder");
  };

  return (
    <div className=" text-white mt-2 relative">
          <h1 className="mb-2.5 font-semibold text-2xl">Edge</h1>
      {/* Tabs Header */}
      <div className="flex justify-between items-center border-b border-gray-700 pb-6 flex-wrap gap-3">
        <div className="flex flex-wrap space-x-2.5 gap-3">
          {tabs.map((tab) => (
            <Buttonborder
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              // icon={tab.icon}
              name={tab.label}
              classNameborder={`bg-transparent capitalize border rounded-3xl px-3 py-1 transition ${
                activeTab === tab.id
                  ? "text-white font-semibold "
                  : "text-gray-400 "
              }`}
            />
          ))}
        </div>
        <Buttonborder name="Filter" icon={IoFilterOutline} />
      </div>

  {activeTab === "skills" && (       
          <ProfileSkillSection />         
  )
}
          {/* project */}
  {activeTab === "projects" && (       
          <ProjectSection />         
  )
}
  {activeTab === "resume" && (       
          <ResumeCVSection />         
  )
}
      {/* Premium Services */}
      {activeTab === "premium" && (
        <div className="mt-10 space-y-6">
          {premiumServices.map((service, index) => {
            const isHovered = hoveredService === service.id;
            const ServiceIcon = service.Icon;
            
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className={`relative border border-gray-800 rounded-xl p-6 transition-all duration-300 group hover:border-[#2A2B32] ${
                  service.disabled ? "opacity-60" : "opacity-100"
                }`}
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    {ServiceIcon && <ServiceIcon className="text-3xl border border-text-white p-1 text-gray-300" />}
                    {/* <h1 className="text-3xl font-bold text-[#7AA2FF]">
                      {String(index + 1).padStart(2, "0")}
                    </h1> */}
                    <div>
                      <h3 className="text-lg font-semibold">{service.title}</h3>
                      <p className="text-gray-400 text-sm">{service.desc}</p>
                    </div>
                  </div>

                     <div className="flex flex-col items-end gap-2">
                     <span className="text-sm border border-gray-200 px-2 py-0.5  text-gray-400">
                       {service.tag}
                     </span>
                       <FaChevronRight
    className="text-gray-500 transform transition-all mt-2 duration-300 group-hover:translate-y-1 group-hover:rotate-90"
  />
                   </div>
                </div>

                {/* Hover Details */}
                {isHovered && service.hoverDesc && !service.disabled && (
                  <div className="mt-4 transition-all duration-300 ease-in-out animate-fadeIn">
                    <ul className="grid grid-cols-1 md:grid-cols-2 list-disc list-inside text-sm text-gray-300 space-y-1">
                      {service.hoverDesc.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>

                    {/* Conditional Buttons */}
                    {service.type === "course" && (
                      <div className="mt-4">
                        <Buttonborder
                          name="Explore Now"
                          classNameborder="!bg-white !text-black !font-semibold"
                          onClick={() => handleAction(service)}
                        />
                      </div>
                    )}

                    {service.type === "resume" && (
                      <div className="mt-4 text-gray-400 text-sm italic">
                        Hover to preview (no button available)
                      </div>
                    )}
                  </div>
                )}

                {/* Button */}
                <div className="mt-4">
                  {service.disabled &&  (
                    <div className="flex items-center gap-1 text-gray-500 text-sm border border-gray-700 rounded-md px-3 py-1">
                      <IoLockClosedOutline className="w-4 h-4" /> Coming Soon
                    </div>
                  ) }
                </div>
              </div>
            );
          })}

          {/* Notify Section */}
          <div className="border border-gray-800 p-5 flex gap-3 items-start rounded-xl">
            <HiOutlineStar className="text-white text-xl mt-1" />
            <div>
              <h3 className="text-sm text-gray-400">
                More premium services in Pipeline
              </h3>
              <p className="text-gray-500 text-xs mt-1">
                We're building something special. Additional career-boosting
                services will be revealed soon. Be the first to know when they
                launch.
              </p>
              <Buttonborder 
                name="Notify Me" 
                classNameborder="mt-3 !rounded-none !bg-transparent border-2 border-gray-400" 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}