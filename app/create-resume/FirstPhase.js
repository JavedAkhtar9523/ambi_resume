"use client";
import { useState } from "react";
import { useSelector } from "react-redux";
import Modal from "../components/Modal";
import { CiFileOn } from "react-icons/ci";
import { FiEdit2 } from "react-icons/fi";
import Button, { Buttonborder } from '../components/Button';
import { IoCloudUploadOutline } from "react-icons/io5";
// import { useNavigate } from "react-router-dom";

import VideoResumeSection from './VideoResumeSection';

import { useRouter } from "next/navigation";
export default function FirstPhase() {
  const currentUser = useSelector((state) => state.users?.currentUser);
   const router = useRouter();
   
  const [resumes, setResumes] = useState([
    {
      id: 1,
      title: "Untitled",
      lastUpdated: "26 February, 2025, 8:26pm",
    },
  ]);
  const [activeTab, setActiveTab] = useState("Resume");
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [editingResumeId, setEditingResumeId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");

  const handleCreateNewResume = () => {
    setShowResumeModal(true);
  };

  const handleStartNewResume = () => {
    const newResume = {
      id: resumes.length + 1,
      title: "New Resume",
      lastUpdated: new Date().toLocaleString(),
    };
    setResumes([newResume, ...resumes]);

    router.push('/create-resume/resume-building');
    setShowResumeModal(false);
    // Here you would typically navigate to the resume builder page
    // alert("Starting new resume creation wizard...");
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Auto-proceed to next page when file is selected
      handleUseUploadedResume();
    }
  };


  
const handleUseUploadedResume = () => {
  if (selectedFile) {
    // Process uploaded file data
    const uploadedData = {
      fileName: selectedFile.name,
      fileType: selectedFile.type,
      fileSize: selectedFile.size,
      uploadedAt: new Date().toISOString(),
    };

    // Navigate to resume builder with uploaded file data
    router.push('resumebuilder/resume-building');
    
    const newResume = {
      id: resumes.length + 1,
      title: `Uploaded - ${selectedFile.name}`,
      lastUpdated: new Date().toLocaleString(),
      isUploaded: true,
      fileData: uploadedData
    };
    setResumes([newResume, ...resumes]);
    setShowResumeModal(false);
    setSelectedFile(null);
  }
}; 
const handleEditResume = (id) => {
    // Navigate to resume builder with existing resume data
    const resumeToEdit = resumes.find(resume => resume.id === id);
    if (resumeToEdit) {
      router.push('create-resume/resume-building');
    }
  };

  const handleShare = (id) => {
    alert(`Sharing resume ID: ${id}`);
  };

  const handleDownload = (id) => {
    alert(`Downloading resume ID: ${id}`);
  };

  // Start editing resume title
  const startEditingTitle = (resume) => {
    setEditingResumeId(resume.id);
    setEditedTitle(resume.title);
  };

  // Save edited title
  const saveEditedTitle = (id) => {
    setResumes(resumes.map(resume => 
      resume.id === id ? { ...resume, title: editedTitle } : resume
    ));
    setEditingResumeId(null);
    setEditedTitle("");
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingResumeId(null);
    setEditedTitle("");
  };

  return (
    <div className="">
      {/* Header */}
      <div className="px-4 sm:px-8 lg:px-20 py-8 sm:py-12 lg:py-16 bg-[#edf9f8da] relative mb-6">
        <div className="relative z-10 sm:max-w-xl lg:w-full">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
            Hello, <span className="text-[#5561d0]">{currentUser?.name || "User"}</span>
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base lg:text-lg max-w-2xl">
            Are you ready to create job-ready resumes and cover letters that get
            noticed by recruiters?
          </p>
        </div>
        
        {/* Illustration positioned absolutely */}
        <div className="absolute sm:right-[40%] hidden sm:block sm:top-[60%] md:top-[40%] lg:right-28">
          <img
            src="/Happy Girl.png"
            alt="Illustration"
            className="w-32 h-40 sm:w-36 sm:h-44 lg:w-40 lg:h-52 object-cover"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 sm:px-8 lg:px-20 py-8 sm:py-12 lg:py-16 mb-6">
        <div className="flex gap-4 mb-6 border-b border-gray-300">
          {["Resume", "Cover Letter"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-5 font-medium ${
                activeTab === tab
                  ? "border-b-2 border-purple-600 text-purple-600"
                  : "text-gray-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Resume" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Create New Resume */}
            <div 
              className="border border-gray-200 rounded-xl px-6 py-10 flex flex-col justify-between shadow hover:shadow-lg transition cursor-pointer"
              onClick={handleCreateNewResume}
            >
              <div>
                <h2 className="font-semibold text-lg mb-2">New Resume</h2>
                <p className="text-gray-500 text-sm">
                  Create a tailored resume for each job application. Double your
                  chances of getting hired!
                </p>
              </div>
              <Buttonborder onClick={handleCreateNewResume} name="+ Create new Resume" classNameborder="mt-4 !text-center py-2.5 !text-[14px] font-lato"  />
            </div>

            {/* Existing Resumes */}
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="border border-gray-200 rounded-xl p-6 flex flex-col justify-between shadow hover:shadow-lg transition"
              >
                <div>
               <div className="flex justify-between items-start mb-2">
  {editingResumeId === resume.id ? (
    <>
      {/* Editable Input Field */}
      <div className="flex-1 mr-2">
        <input
          type="text"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          className="w-full rounded-[15px] px-3 py-2 bg-[#333A44] text-white text-[15px] focus:outline-none focus:ring-1 focus:ring-gray-300"
          onKeyDown={(e) => {
            if (e.key === "Enter") saveEditedTitle(resume.id);
            if (e.key === "Escape") cancelEditing();
          }}
          autoFocus
        />
      </div>

      {/* Save / Cancel Buttons */}
      <div className="flex gap-2">
        <Buttonborder
          onClick={() => saveEditedTitle(resume.id)}
          name="Save"
          classNameborder="flex items-center justify-center gap-2 w-full px-4 border rounded-full text-white cursor-pointer transition-colors duration-200"
        />

        <Buttonborder
          onClick={cancelEditing}
          name="Cancel"
          classNameborder="flex items-center justify-center gap-2 w-full px-4 border rounded-full text-white cursor-pointer transition-colors duration-200"
        />
      </div>
    </>
  ) : (
    <div className="flex items-center gap-2">
      <h2 className="font-semibold text-lg">{resume.title}</h2>
      <button
        onClick={() => startEditingTitle(resume)}
        className="text-gray-500 hover:text-purple-600 transition"
      >
        <FiEdit2 className="w-4 h-4" />
      </button>
    </div>
  )}
</div>

                  <p className="text-gray-400 text-sm">
                    last updated at {resume.lastUpdated}
                  </p>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEditResume(resume.id)}
                    className=" border  px-3 py-1 rounded-md transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleShare(resume.id)}
                    className=" border  px-3 py-1 rounded-md transition"
                  >
                    Share
                  </button>
                  <button
                    onClick={() => handleDownload(resume.id)}
                    className=" border  px-3 py-1 rounded-md transition"
                  >
                    Download PDF 
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-600 mb-4">
              Cover Letter Builder Coming Soon
            </h3>
            <p className="text-gray-500">
              We're working on an amazing cover letter builder. Stay tuned!
            </p>
          </div>
        )}
      </div>

{/* video section  */}
<VideoResumeSection />
      {/* Resume Creation Modal */}
      <Modal 
        show={showResumeModal} 
        onClose={() => setShowResumeModal(false)} 
        title="How would you like to build your resume?"
        widthClass="!max-w-2xl border-none"
      >
        <p className="text-gray-300   leading-relaxed text-base">
          Not sure where to start? Build your resume from the ground up or upload your existing one—
          we'll make it easy either way!
        </p>

        <div className="space-y-">
          {/* Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Start with new resume option */}
            <div className="border border-gray-600 rounded-2xl p-8 hover:border-gray-300 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 group bg-gradient-to-b from-gray-800/50 to-gray-900/30">
              <div className="flex flex-col items-center text-center h-full">
                {/* Icon Container */}
                <div className="w-14 h-14 bg-gray-700 rounded-2xl flex items-center justify-center mb-6 ">
                  <CiFileOn className="w-10 h-10 text-white" />
                </div>
                
                {/* Content */}
                <h4 className="text-white font-semibold  mb-3">
                  Start with a new resume
                </h4>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed flex-grow">
                  Get step-by-step support with expert content suggestions at your fingertips!
                </p>
                
                {/* Button */}
                <Buttonborder 
                  onClick={handleStartNewResume} 
                  name="+ Create new Resume" 
                  classNameborder="flex items-center justify-center gap-2 w-full py-3 px-4 border rounded-full  text-white cursor-pointer transition-colors duration-200 font-medium text-sm"  
                />
              </div>
            </div>

            {/* Upload existing resume option */}
            <div className="border border-gray-600 rounded-2xl p-8 hover:border-gray-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 group bg-gradient-to-b from-gray-800/50 to-gray-900/30">
              <div className="flex flex-col items-center text-center h-full">
                {/* Icon Container */}
                <div className="w-14 h-14 bg-gray-700 rounded-2xl flex items-center justify-center mb-6 duration-300">
                  <IoCloudUploadOutline className="w-10 h-10 text-white" />
                </div>
                
                {/* Content */}
                <h4 className="text-white font-semibold  mb-3">
                  Upload an existing resume
                </h4>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed flex-grow">
                  Edit your resume using expertly generated content in a fresh, new design.
                </p>
                
                {/* File Upload Section */}
                <div className="space-y-4 w-full">
                  {/* Hidden File Input */}
                  <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  
                  {/* Custom Upload Button */}
                  <label 
                    htmlFor="resume-upload"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 border rounded-full  text-white cursor-pointer transition-colors duration-200 font-medium text-sm"
                  >
                    <IoCloudUploadOutline className="w-5 h-5" />
                    Choose File
                  </label>
                  
                  {/* Selected File Display - Removed as per requirement */}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="text-center pt-4 border-t border-gray-700">
            <p className="text-gray-400 text-sm">
              Supported formats: PDF, DOC, DOCX, TXT (Max 5MB)
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );

}



// "use client";
// import { useState } from "react";
// import { useSelector } from "react-redux";
// import Modal from "../components/Modal";
// import { CiFileOn } from "react-icons/ci";
// import { FiEdit2 } from "react-icons/fi";
// import Button, { Buttonborder } from '../components/Button';
// import { IoCloudUploadOutline } from "react-icons/io5";
// // import { useNavigate } from "react-router-dom";

// import VideoResumeSection from './VideoResumeSection';

// import { useRouter } from "next/navigation";
// export default function FirstPhase() {
//   const currentUser = useSelector((state) => state.users?.currentUser);
//    const router = useRouter();
   
//   const [resumes, setResumes] = useState([
//     {
//       id: 1,
//       title: "Untitled",
//       lastUpdated: "26 February, 2025, 8:26pm",
//     },
//   ]);
//   const [activeTab, setActiveTab] = useState("Resume");
//   const [showResumeModal, setShowResumeModal] = useState(false);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [editingResumeId, setEditingResumeId] = useState(null);
//   const [editedTitle, setEditedTitle] = useState("");

//   const handleCreateNewResume = () => {
//     setShowResumeModal(true);
//   };

//   const handleStartNewResume = () => {
//     const newResume = {
//       id: resumes.length + 1,
//       title: "New Resume",
//       lastUpdated: new Date().toLocaleString(),
//     };
//     setResumes([newResume, ...resumes]);

//     router.push('/create-resume/resume-building');
//     setShowResumeModal(false);
//     // Here you would typically navigate to the resume builder page
//     // alert("Starting new resume creation wizard...");
//   };

//   const handleFileUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setSelectedFile(file);
//       // Auto-proceed to next page when file is selected
//       handleUseUploadedResume();
//     }
//   };


  
// const handleUseUploadedResume = () => {
//   if (selectedFile) {
//     // Process uploaded file data
//     const uploadedData = {
//       fileName: selectedFile.name,
//       fileType: selectedFile.type,
//       fileSize: selectedFile.size,
//       uploadedAt: new Date().toISOString(),
//     };

//     // Navigate to resume builder with uploaded file data
//     router.push('create-resume/resume-building');
    
//     const newResume = {
//       id: resumes.length + 1,
//       title: `Uploaded - ${selectedFile.name}`,
//       lastUpdated: new Date().toLocaleString(),
//       isUploaded: true,
//       fileData: uploadedData
//     };
//     setResumes([newResume, ...resumes]);
//     setShowResumeModal(false);
//     setSelectedFile(null);
//   }
// }; 
// const handleEditResume = (id) => {
//     // Navigate to resume builder with existing resume data
//     const resumeToEdit = resumes.find(resume => resume.id === id);
//     if (resumeToEdit) {
//       router.push('create-resume/resume-building');
//     }
//   };

//   const handleShare = (id) => {
//     alert(`Sharing resume ID: ${id}`);
//   };

//   const handleDownload = (id) => {
//     alert(`Downloading resume ID: ${id}`);
//   };

//   // Start editing resume title
//   const startEditingTitle = (resume) => {
//     setEditingResumeId(resume.id);
//     setEditedTitle(resume.title);
//   };

//   // Save edited title
//   const saveEditedTitle = (id) => {
//     setResumes(resumes.slice(0,1).map(resume => 
//       resume.id === id ? { ...resume, title: editedTitle } : resume
//     ));
//     setEditingResumeId(null);
//     setEditedTitle("");
//   };

//   // Cancel editing
//   const cancelEditing = () => {
//     setEditingResumeId(null);
//     setEditedTitle("");
//   };

//   return (
//     <div className="">
//       {/* Header */}
//       <div className="px-4 sm:px-8 lg:px-20 py-8 sm:py-12 lg:py-16 bg-[#edf9f8da] relative mb-6">
//         <div className="relative z-10 sm:max-w-xl lg:w-full">
//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
//             Hello, <span className="text-[#5561d0]">{currentUser?.name || "User"}</span>
//           </h1>
//           <p className="text-gray-600 mt-2 text-sm sm:text-base lg:text-lg max-w-2xl">
//             Are you ready to create job-ready resumes and cover letters that get
//             noticed by recruiters?
//           </p>
//         </div>
        
//         {/* Illustration positioned absolutely */}
//         <div className="absolute sm:right-[40%] hidden sm:block sm:top-[60%] md:top-[40%] lg:right-28">
//           <img
//             src="/Happy Girl.png"
//             alt="Illustration"
//             className="w-32 h-40 sm:w-36 sm:h-44 lg:w-40 lg:h-52 object-cover"
//           />
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="px-4 sm:px-8 lg:px-20 py-8 sm:py-12 lg:py-16 mb-6">
//         <div className="flex gap-4 mb-6 border-b border-gray-300">
//           {["Resume", "Cover Letter"].map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`pb-2 px-5 font-medium ${
//                 activeTab === tab
//                   ? "border-b-2 border-purple-600 text-purple-600"
//                   : "text-gray-500"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {activeTab === "Resume" ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Create New Resume */}
//             <div 
//               className="border border-gray-200 rounded-xl px-6 py-10 flex flex-col justify-between shadow hover:shadow-lg transition cursor-pointer"
//               onClick={handleCreateNewResume}
//             >
//               <div>
//                 <h2 className="font-semibold text-lg mb-2">New Resume</h2>
//                 <p className="text-gray-500 text-sm">
//                   Create a tailored resume for each job application. Double your
//                   chances of getting hired!
//                 </p>
//               </div>
//               <Buttonborder onClick={handleCreateNewResume} name="+ Create new Resume" classNameborder="mt-4 !text-center py-2.5 !text-[14px] font-lato"  />
//             </div>

//             {/* Existing Resumes */}
//             {resumes.slice(0,1).map((resume) => (
//               <div
//                 key={resume.id}
//                 className="border border-gray-200 rounded-xl p-6 flex flex-col justify-between shadow hover:shadow-lg transition"
//               >
//                 <div>
//                <div className="flex justify-between items-start mb-2">
//   {editingResumeId === resume.id ? (
//     <>
//       {/* Editable Input Field */}
//       <div className="flex-1 mr-2">
//         <input
//           type="text"
//           value={editedTitle}
//           onChange={(e) => setEditedTitle(e.target.value)}
//           className="w-full rounded-[15px] px-3 py-2 bg-[#333A44] text-white text-[15px] focus:outline-none focus:ring-1 focus:ring-gray-300"
//           onKeyDown={(e) => {
//             if (e.key === "Enter") saveEditedTitle(resume.id);
//             if (e.key === "Escape") cancelEditing();
//           }}
//           autoFocus
//         />
//       </div>

//       {/* Save / Cancel Buttons */}
//       <div className="flex gap-2">
//         <Buttonborder
//           onClick={() => saveEditedTitle(resume.id)}
//           name="Save"
//           classNameborder="flex items-center justify-center gap-2 w-full px-4 border rounded-full text-white cursor-pointer transition-colors duration-200"
//         />

//         <Buttonborder
//           onClick={cancelEditing}
//           name="Cancel"
//           classNameborder="flex items-center justify-center gap-2 w-full px-4 border rounded-full text-white cursor-pointer transition-colors duration-200"
//         />
//       </div>
//     </>
//   ) : (
//     <div className="flex items-center gap-2">
//       <h2 className="font-semibold text-lg">{resume.title}</h2>
//       <button
//         onClick={() => startEditingTitle(resume)}
//         className="text-gray-500 hover:text-purple-600 transition"
//       >
//         <FiEdit2 className="w-4 h-4" />
//       </button>
//     </div>
//   )}
// </div>

//                   <p className="text-gray-400 text-sm">
//                     last updated at {resume.lastUpdated}
//                   </p>
//                 </div>
//                 <div className="flex gap-2 mt-4">
//                   <button
//                     onClick={() => handleEditResume(resume.id)}
//                     className=" border  px-3 py-1 rounded-md transition"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleShare(resume.id)}
//                     className=" border  px-3 py-1 rounded-md transition"
//                   >
//                     Share
//                   </button>
//                   <button
//                     onClick={() => handleDownload(resume.id)}
//                     className=" border  px-3 py-1 rounded-md transition"
//                   >
//                     Download PDF 
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-12">
//             <h3 className="text-xl font-semibold text-gray-600 mb-4">
//               Cover Letter Builder Coming Soon
//             </h3>
//             <p className="text-gray-500">
//               We're working on an amazing cover letter builder. Stay tuned!
//             </p>
//           </div>
//         )}
//       </div>

// {/* video section  */}
// <VideoResumeSection />
//       {/* Resume Creation Modal */}
//       <Modal 
//         show={showResumeModal} 
//         onClose={() => setShowResumeModal(false)} 
//         title="How would you like to build your resume?"
//         widthClass="!max-w-2xl"
//       >
//         <p className="text-gray-300   leading-relaxed text-base">
//           Not sure where to start? Build your resume from the ground up or upload your existing one—
//           we'll make it easy either way!
//         </p>

//         <div className="space-y-">
//           {/* Options Grid */}
//           <div className="">
            
//             {/* Start with new resume option */}
//             <div className="border my-3 border-gray-600 rounded-2xl p-8 hover:border-gray-300 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 group bg-gradient-to-b from-gray-800/50 to-gray-900/30">
//               <div className="flex flex-col items-center text-center h-full">
//                 {/* Icon Container */}
//                 <div className="w-14 h-14 bg-gray-700 rounded-2xl flex items-center justify-center mb-6 ">
//                   <CiFileOn className="w-10 h-10 text-white" />
//                 </div>
                
//                 {/* Content */}
//                 <h4 className="text-white font-semibold  mb-3">
//                   Start with a new resume
//                 </h4>
//                 <p className="text-gray-300 text-sm mb-6 leading-relaxed flex-grow">
//                   Get step-by-step support with expert content suggestions at your fingertips!
//                 </p>
                
//                 {/* Button */}
//                 <Buttonborder 
//                   onClick={handleStartNewResume} 
//                   name="+ Create new Resume" 
//                   classNameborder="flex items-center justify-center gap-2 w-full py-3 px-4 border rounded-full  text-white cursor-pointer transition-colors duration-200 font-medium text-sm"  
//                 />
//               </div>
//             </div>

//           </div>

//           {/* Additional Info */}
//           <div className="text-center pt-4 border-t border-gray-700">
//             <p className="text-gray-400 text-sm">
//               Supported formats: PDF, DOC, DOCX, TXT (Max 5MB)
//             </p>
//           </div>
//         </div>
//       </Modal>
//     </div>
//   );

// }




