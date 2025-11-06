// "use client";
// import React, { useMemo } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { toggleSaveItem, selectCurrentUser } from "../store/userSlice";
// import { Bookmark, Trash2 } from "lucide-react";

// export default function SavedItemsPage() {
//   const dispatch = useDispatch();
//   const currentUser = useSelector(selectCurrentUser);
//   const [activeTab, setActiveTab] = React.useState("posts");

//   // dynamically filter saved items by type
//   const savedItems = useMemo(() => {
//     if (!currentUser?.saved) return [];
//     const ids = currentUser.saved[activeTab] || [];
//     const items = (currentUser[activeTab] || []).filter((x) =>
//       ids.includes(x.id)
//     );
//     return items;
//   }, [activeTab, currentUser]);

//   return (
//     <div className="flex min-h-screen bg-[#070C11] text-gray-100 font-inter">
//       {/* Sidebar */}
//       <aside className="w-64 bg-[#0C121A] border-r border-gray-800 p-5">
//         <h2 className="text-lg font-semibold mb-5">Saved Items</h2>
//         {Object.keys(currentUser?.saved || {}).map((type) => (
//           <button
//             key={type}
//             onClick={() => setActiveTab(type)}
//             className={`block w-full text-left px-3 py-2 rounded-md mb-2 ${
//               activeTab === type
//                 ? "bg-blue-900/30 text-blue-400"
//                 : "hover:bg-[#111924]"
//             }`}
//           >
//             {type[0].toUpperCase() + type.slice(1)}{" "}
//             <span className="text-gray-500">
//               ({currentUser.saved[type]?.length || 0})
//             </span>
//           </button>
//         ))}
//       </aside>

//       {/* Main */}
//       <main className="flex-1 p-6">
//         <h1 className="text-2xl font-semibold mb-5 capitalize">{activeTab}</h1>

//         {savedItems.length === 0 ? (
//           <p className="text-gray-500">No saved {activeTab} yet.</p>
//         ) : (
//           <div className="space-y-3">
//             {savedItems.map((item) => (
//               <div
//                 key={item.id}
//                 className="p-4 rounded-lg bg-[#0C121A] border border-gray-800 flex justify-between items-center"
//               >
//                 <div>
//                   <h3 className="font-medium text-gray-100">{item.title}</h3>
//                   <p className="text-sm text-gray-400">{item.description}</p>
//                 </div>
//                 <button
//                   onClick={() =>
//                     dispatch(toggleSaveItem({ type: activeTab, id: item.id }))
//                   }
//                   className="text-gray-400 hover:text-red-500 flex items-center gap-1"
//                 >
//                   <Trash2 size={16} /> Remove
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }


"use client";

import React, { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleSaveItem, selectCurrentUser } from "../store/userSlice";
import { Trash2, Bookmark } from "lucide-react";
import LinkButton from "../button/Button";


export default function SavedItemsPage() {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);
  const [activeTab, setActiveTab] = React.useState("posts");

  // dynamically filter saved items by type
  const savedItems = useMemo(() => {
    if (!currentUser?.saved) return [];
    const ids = currentUser.saved[activeTab] || [];
    const items = (currentUser[activeTab] || []).filter((x) =>
      ids.includes(x.id)
    );
    return items;
  }, [activeTab, currentUser]);

  const handleRemove = (type, id) => {
    dispatch(toggleSaveItem({ type, id }));
  };

  return (
    <div className=" bg-[#070C11] text-gray-100 font-inter">
      {/* Sidebar */}
      <aside className=" bg-[#0C121A] border-r border-gray-800 p-5 ">
        <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-blue-400" /> Saved Items
        </h2>
        <div className="flex justify-between mt-3">
 {Object.keys(currentUser?.saved || {}).map((type) => (
          <button
            key={type}
            onClick={() => setActiveTab(type)}
            className={`block w-full text-left px-3 py-2 rounded-md mb-2 capitalize transition ${
              activeTab === type
                ? "bg-blue-900/30 text-blue-400 font-medium"
                : "hover:bg-[#111924] text-gray-300"
            }`}
          >
            {type}
            <span className="text-gray-500 ml-2">
              ({currentUser.saved[type]?.length || 0})
            </span>
          </button>
        ))}
        </div>
       
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-5 capitalize text-white">
          Saved {activeTab}
        </h1>

        {savedItems.length === 0 ? (
          <p className="text-gray-500 mt-20 text-center">
            No saved {activeTab} yet.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {savedItems.map((item) => (
              <div key={item.id} className="relative group">
                {/* Dynamic Card Render */}
                {renderCardByType(item, activeTab, () =>
                  handleRemove(activeTab, item.id)
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// 🎨 TYPE-WISE CARD DESIGN
function renderCardByType(item, type, onRemove) {
  switch (type) {
    case "posts":
      return <PostCard item={item} onRemove={onRemove} />;
    case "courses":
      return <CourseCard item={item} onRemove={onRemove} />;
    case "mentors":
      return <MentorCard item={item} onRemove={onRemove} />;
    case "collabs":
      return <CollabCard item={item} onRemove={onRemove} />;
    case "jobs":
      return <JobCard job={item} />;
    case "articles":
      return <ArticleCard item={item} onRemove={onRemove} />;
    case "services":
      return <ServiceCard item={item} onRemove={onRemove} />;
    default:
      return (
        <DefaultCard item={item} onRemove={onRemove} type={type} />
      );
  }
}

function PostCard({ item, onRemove }) {
  return (
    <div className="bg-[#0C121A] border border-gray-800 p-4 rounded-xl hover:shadow-md transition">
      <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
      <p className="text-sm text-gray-400 line-clamp-2">{item.content}</p>
      <div className="flex justify-between mt-3 text-sm text-gray-500">
        <span>{item.author}</span>
        <button
          onClick={onRemove}
          className="hover:text-red-500 flex items-center gap-1"
        >
          <Trash2 size={14} /> Remove
        </button>
      </div>
    </div>
  );
}

function MentorCard({ item, onRemove }) {
  return (
    <div className="bg-[#0C121A] border border-gray-800 p-4 rounded-xl text-center hover:shadow-md transition">
      <img
        src={item.avatar}
        alt={item.name}
        className="w-20 h-20 rounded-full mx-auto mb-3"
      />
      <h3 className="font-semibold text-white">{item.name}</h3>
      <p className="text-sm text-gray-400">{item.specialization}</p>
      <div className="flex justify-center mt-2">
        <button
          onClick={onRemove}
          className="hover:text-red-500 flex items-center gap-1 text-xs"
        >
          <Trash2 size={14} /> Remove
        </button>
      </div>
    </div>
  );
}
function CollabCard({ item, onRemove }) {
  return (
    <div className="bg-[#0C121A] border border-gray-800 p-4 rounded-xl hover:shadow-md transition">
      <h3 className="font-semibold text-white">{item.projectName}</h3>
      <p className="text-sm text-gray-400 line-clamp-2">{item.description}</p>
      <div className="flex justify-between mt-3 text-xs text-gray-500">
        <span>{item.teamSize} members</span>
        <button
          onClick={onRemove}
          className="hover:text-red-500 flex items-center gap-1"
        >
          <Trash2 size={14} /> Remove
        </button>
      </div>
    </div>
  );
}
function ArticleCard({ item, onRemove }) {
  return (
    <div className="bg-[#0C121A] border border-gray-800 p-4 rounded-xl hover:shadow-md transition">
      <h3 className="font-semibold text-white">{item.title}</h3>
      <p className="text-sm text-gray-400 line-clamp-2">{item.summary}</p>
      <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
        <span>{item.author}</span>
        <button
          onClick={onRemove}
          className="hover:text-red-500 flex items-center gap-1"
        >
          <Trash2 size={14} /> Remove
        </button>
      </div>
    </div>
  );
}

function CourseCard({ item, onRemove }) {
  return (
    <div className="bg-[#0C121A] border border-gray-800 p-4 rounded-xl hover:shadow-md transition">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="rounded-lg mb-3 w-full h-36 object-cover"
      />
      <h3 className="font-semibold text-white">{item.title}</h3>
      <p className="text-sm text-gray-400">{item.instructor}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="text-xs text-blue-400">{item.level}</span>
        <button
          onClick={onRemove}
          className="hover:text-red-500 flex items-center gap-1 text-xs"
        >
          <Trash2 size={14} /> Remove
        </button>
      </div>
    </div>
  );
}
















// "use client";
// import React, { useState } from "react";
// import {
//   Bookmark,
//   Briefcase,
//   FileText,
//   Brain,
//   Users,
//   Trash2,
//   Share2,
//   Download,
//   BarChart2,
// } from "lucide-react";

// // 🔹 Dummy Data (Replace later with Redux/LocalStorage)
// const dummyUser = {
//   id: "u123",
//   name: "Rupendra Vishwakarma",
//   saved: {
//     posts: [1, 2],
//     jobs: [3],
//     courses: [4],
//     collabs: [],
//   },
//   posts: [
//     {
//       id: 1,
//       author: "Anjali Sharma",
//       role: "Frontend Engineer @Microsoft",
//       content:
//         "🚀 Just completed building a scalable design system in React & Tailwind!",
//       time: "3h ago",
//       category: "Frontend Dev",
//     },
//     {
//       id: 2,
//       author: "Rajesh Kumar",
//       role: "Data Scientist @Google",
//       content:
//         "💡 Deep Learning isn’t magic — it’s gradient descent done right.",
//       time: "1d ago",
//       category: "AI & ML",
//     },
//   ],
//   jobs: [
//     {
//       id: 3,
//       title: "Full Stack Developer",
//       company: "OpenAI",
//       location: "Remote · Worldwide",
//       type: "Full-time",
//     },
//   ],
//   courses: [
//     {
//       id: 4,
//       title: "React + Node.js Advanced Bootcamp",
//       platform: "Udemy",
//       duration: "42 hours",
//     },
//   ],
// };

// export default function SavedPage() {
//   const [activeTab, setActiveTab] = useState("posts");
//   const [user, setUser] = useState(dummyUser);

//   const tabs = [
//     { id: "posts", label: "Posts", icon: <Bookmark size={18} /> },
//     { id: "jobs", label: "Jobs", icon: <Briefcase size={18} /> },
//     { id: "courses", label: "Courses", icon: <FileText size={18} /> },
//     { id: "collabs", label: "Collaborations", icon: <Users size={18} /> },
//     { id: "ai", label: "AI Coach", icon: <Brain size={18} /> },
//   ];

//   // Filter saved items
//   const getItems = (type) => {
//     const ids = user.saved[type] || [];
//     return (user[type] || []).filter((x) => ids.includes(x.id));
//   };

//   const handleRemove = (type, id) => {
//     setUser((prev) => ({
//       ...prev,
//       saved: {
//         ...prev.saved,
//         [type]: prev.saved[type].filter((x) => x !== id),
//       },
//     }));
//   };

//   const items = getItems(activeTab);

//   return (
//     <div className="min-h-screen flex bg-[#070C11] text-gray-200">
//       {/* Sidebar */}
//       <aside className="w-64 bg-[#0B1118] border-r border-gray-800 p-5 hidden md:block">
//         <h2 className="text-lg font-semibold mb-5 text-gray-100">My Items</h2>

//         <ul className="space-y-2">
//           {tabs.map((tab) => (
//             <li key={tab.id}>
//               <button
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium transition-all ${
//                   activeTab === tab.id
//                     ? "bg-blue-900/30 text-blue-400"
//                     : "hover:bg-[#101822] text-gray-400"
//                 }`}
//               >
//                 <span className="flex items-center gap-2">
//                   {tab.icon}
//                   {tab.label}
//                 </span>
//                 <span className="text-xs bg-gray-800 rounded-full px-2 py-0.5">
//                   {user.saved[tab.id]?.length || 0}
//                 </span>
//               </button>
//             </li>
//           ))}
//         </ul>
//       </aside>

//       {/* Main */}
//       <main className="flex-1 p-6 overflow-y-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-6">
//           <h1 className="text-2xl font-semibold capitalize">
//             {activeTab === "ai" ? "AI Coach & Insights" : `Saved ${activeTab}`}
//           </h1>
//           <div className="flex gap-3">
//             <button className="flex items-center gap-2 px-3 py-2 rounded-md bg-gray-800 hover:bg-gray-700 text-sm">
//               <Download size={16} /> Export PDF
//             </button>
//             <button className="flex items-center gap-2 px-3 py-2 rounded-md bg-gray-700 hover:bg-gray-600 text-sm">
//               <BarChart2 size={16} /> View Stats
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         {items.length === 0 ? (
//           <div className="text-gray-500 text-center mt-20">
//             <Bookmark size={40} className="mx-auto mb-3 opacity-60" />
//             <p>No saved {activeTab} yet.</p>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {items.map((item) => (
//               <div
//                 key={item.id}
//                 className="bg-[#0B1118] border border-gray-800 rounded-lg p-4 shadow-sm hover:shadow-md transition-all"
//               >
//                 {activeTab === "posts" && (
//                   <>
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="font-medium text-gray-100">
//                           {item.author}
//                         </h3>
//                         <p className="text-sm text-gray-500">{item.role}</p>
//                       </div>
//                       <span className="text-xs text-gray-400">{item.time}</span>
//                     </div>
//                     <p className="mt-3 text-gray-300 text-sm leading-relaxed">
//                       {item.content}
//                     </p>
//                     <div className="mt-3 flex gap-4 text-sm text-gray-400">
//                       <button className="hover:text-blue-400 flex items-center gap-1">
//                         <Share2 size={14} /> Share
//                       </button>
//                       <button
//                         onClick={() => handleRemove("posts", item.id)}
//                         className="hover:text-red-500 flex items-center gap-1"
//                       >
//                         <Trash2 size={14} /> Remove
//                       </button>
//                     </div>
//                   </>
//                 )}

//                 {activeTab === "jobs" && (
//                   <div>
//                     <h3 className="font-semibold text-gray-100">
//                       {item.title}
//                     </h3>
//                     <p className="text-sm text-gray-400">
//                       {item.company} — {item.location}
//                     </p>
//                     <div className="flex justify-between mt-2 text-sm">
//                       <span className="text-gray-500">{item.type}</span>
//                       <button
//                         onClick={() => handleRemove("jobs", item.id)}
//                         className="text-red-400 hover:text-red-500 flex items-center gap-1"
//                       >
//                         <Trash2 size={14} /> Remove
//                       </button>
//                     </div>
//                   </div>
//                 )}

//                 {activeTab === "courses" && (
//                   <div>
//                     <h3 className="font-semibold text-gray-100">
//                       {item.title}
//                     </h3>
//                     <p className="text-sm text-gray-400">
//                       {item.platform} • {item.duration}
//                     </p>
//                     <button
//                       onClick={() => handleRemove("courses", item.id)}
//                       className="mt-2 text-red-400 hover:text-red-500 flex items-center gap-1 text-sm"
//                     >
//                       <Trash2 size={14} /> Remove
//                     </button>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </main>

//       {/* Right Side */}
//       <aside className="w-80 bg-[#0B1118] border-l border-gray-800 p-5 hidden lg:block">
//         <h2 className="text-lg font-semibold mb-3">AI Mentor Insights</h2>
//         <div className="space-y-3 text-sm text-gray-300">
//           <div className="bg-blue-900/20 p-3 rounded-md border border-blue-900/40">
//             💡 <strong>Tip:</strong> Learn prompt chaining for better AI flow.
//           </div>
//           <div className="bg-green-900/20 p-3 rounded-md border border-green-900/40">
//             🤝 <strong>Collab:</strong> Join weekend AI hackathon group.
//           </div>
//           <div className="bg-purple-900/20 p-3 rounded-md border border-purple-900/40">
//             🎯 <strong>Goal:</strong> Finish “Advanced React + LangChain” course.
//           </div>
//         </div>
//       </aside>
//     </div>
//   );
// }
