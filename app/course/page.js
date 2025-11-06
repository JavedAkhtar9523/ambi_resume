"use client";
import { useState } from "react";

import CourseCard from "./CourseCard";
import { Buttonborder } from "../components/Button";
import { IoFilterOutline } from "react-icons/io5";

export default function Page() {
  const [activeTab, setActiveTab] = useState("My Courses");
  const tabs = [
    { id: "my courses", label: "My Courses" },
    { id: "recommended ", label: "Recommended " },
    { id: "certificates", label: "Certificates" },
  ];

  const courses = [
    {
      title: "UI/UX Design Masterclass",
      instructor: "Sneha Gupta",
      hours: 25,
      rating: 4.9,
      reviews: 3120,
      lessonsCompleted: 60,
      totalLessons: 60,
      notes: 20,
      tags: ["Figma", "Adobe XD", "Design"],
      status: "Completed",
      level: "Advanced",
      progress: 100,
      lastAccess: "3 days ago",
    },
    {
      title: "Full Stack Web Development",
      instructor: "Priya Sharma",
      hours: 40,
      rating: 4.8,
      reviews: 2340,
      lessonsCompleted: 90,
      totalLessons: 120,
      notes: 15,
      tags: ["JavaScript", "React", "Node.js"],
      status: "In Progress",
      level: "Intermediate",
      progress: 75,
      nextLesson: "Building REST APIs",
      lastAccess: "2 hours ago",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8">
      <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center border-b border-gray-700 pb-6 flex-wrap gap-3">
        <div className="flex flex-wrap space-x-2.5 gap-3">
          {tabs.map((tab) => (
            <Buttonborder
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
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

        <div className="mt-6 space-y-6">
          {courses.map((c, i) => (
            <CourseCard key={i} data={c} />
          ))}
        </div>
      </div>
    </div>
  );
}
