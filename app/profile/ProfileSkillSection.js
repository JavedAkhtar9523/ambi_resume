import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  Search,
  Plus,
  X,
  Users,
  TrendingDown,
  Award,
  BookOpen,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Star,
  Activity,
} from "lucide-react";

export default function ProfileSkillSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [expandedSkill, setExpandedSkill] = useState(null);
  const [showCourseSuggestion, setShowCourseSuggestion] = useState(null);

  // Available skills suggestions
  const availableSkills = [
    "React JS",
    "Node JS",
    "Python",
    "Java",
    "JavaScript",
    "TypeScript",
    "Data Structures",
    "Algorithms",
    "System Design",
    "MongoDB",
    "SQL",
    "AWS",
    "Docker",
    "Kubernetes",
    "Angular",
    "Vue JS",
    "Express JS",
    "Django",
    "Flask",
    "Spring Boot",
    "Machine Learning",
    "AI",
    "DevOps",
  ];

  const [userSkills, setUserSkills] = useState([]);

  const filteredSuggestions = availableSkills.filter(
    (skill) =>
      skill.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !userSkills.some((userSkill) => userSkill.name === skill)
  );

  const addSkill = (skillName) => {
    const newSkill = {
      id: Date.now(),
      name: skillName,
      proficiency: 50,
      mentorConnections: Math.floor(Math.random() * 6),
      totalInterviews: Math.floor(Math.random() * 10),
      rejections: Math.floor(Math.random() * 6),
      lastInterview: [
        "2 days ago",
        "1 week ago",
        "3 days ago",
        "5 days ago",
        "Not yet",
      ][Math.floor(Math.random() * 5)],
      trend: ["improving", "stable", "declining"][
        Math.floor(Math.random() * 3)
      ],
    };
    setUserSkills([...userSkills, newSkill]);
    setSearchQuery("");
    setShowSuggestions(false);
  };

  const removeSkill = (id) => {
    setUserSkills(userSkills.filter((skill) => skill.id !== id));
    if (expandedSkill === id) setExpandedSkill(null);
    if (showCourseSuggestion === id) setShowCourseSuggestion(null);
  };

  const getInterviewData = (skill) => [
    { month: "Jan", success: 1, failed: 0 },
    { month: "Feb", success: 2, failed: 1 },
    { month: "Mar", success: 0, failed: 2 },
    {
      month: "Apr",
      success: 1,
      failed: skill.rejections - 3 > 0 ? skill.rejections - 3 : 0,
    },
  ];

  const getMentorGrowth = (skill) => [
    { month: "Jan", count: 1 },
    { month: "Feb", count: 3 },
    { month: "Mar", count: 5 },
    { month: "Apr", count: skill.mentorConnections },
  ];

  const getSkillComparison = (skill) => [
    { skill: "Technical", value: skill.proficiency },
    { skill: "Communication", value: skill.proficiency - 10 },
    { skill: "Problem Solving", value: skill.proficiency + 5 },
    { skill: "Team Work", value: skill.proficiency - 5 },
  ];

  const recommendedCourses = [
    {
      id: 1,
      title: "Complete DSA Masterclass 2024",
      instructor: "Striver",
      price: "₹2,999",
      discount: "₹999",
      rating: 4.9,
      students: "50k+",
      duration: "60 hours",
      includes: ["Live Sessions", "Practice Problems", "Interview Prep"],
    },
    {
      id: 2,
      title: "System Design for Interviews",
      instructor: "Gaurav Sen",
      price: "₹3,499",
      discount: "₹1,499",
      rating: 4.8,
      students: "30k+",
      duration: "40 hours",
      includes: ["Real Examples", "Case Studies", "Mock Interviews"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#070C11] p-6">
      {userSkills.some((skill) => skill.rejections >= 3) && (
        <div className="max-w-6xl mx-auto mb-6">
          <div className="bg-gradient-to-r from-red-900/90 to-orange-900/90 border-2 border-red-600/50 rounded-xl p-6 shadow-2xl">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-10 h-10 text-red-400 flex-shrink-0 animate-pulse" />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">
                  ⚠ Skill Improvement Alert!
                </h3>
                <p className="text-red-100 mb-3">
                  You're getting multiple rejections for some of your skills.
                  Check out recommended courses to improve your performance!
                </p>
                <button
                  onClick={() => {
                    const weakSkill = userSkills.find((s) => s.rejections >= 3);
                    if (weakSkill) {
                      setExpandedSkill(weakSkill.id);
                      setShowCourseSuggestion(weakSkill.id);
                      setTimeout(() => {
                     document
                    .getElementById(`skill-${weakSkill.id}`)
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                      }, 100);
                    }
                  }}
                  className="bg-white text-red-900 font-bold px-6 py-2 rounded-lg hover:bg-red-50 transition-all"
                >
                  View Recommended Courses
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-white mb-2 flex items-center gap-3">
            <Award className="w-6 h-6 text-gray-100" />
            My Skills
          </h1>
          <p className="text-gray-400">
            Manage your skills, track interview performance, and connect with
            mentors
          </p>
        </div>

        <div className= "bg-[#10151B] backdrop-blur-sm rounded-xl border border-gray-600/50 p-6 mb-8 shadow-xl">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Plus className="w-6 h-6 text-gray-100" />
            Add New Skill
          </h2>

          <div className="relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search skills (e.g., React JS, Python, Data Structures...)"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full pl-12 pr-4 py-3 bg-gray-900/80 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-all"
              />
            </div>

            {showSuggestions &&
              searchQuery &&
              filteredSuggestions.length > 0 && (
                <div className="absolute w-full mt-2 bg-gray-800 border border-gray-600 rounded-xl overflow-hidden shadow-2xl z-10 max-h-64 overflow-y-auto">
                  {filteredSuggestions.map((skill, index) => (
                    <button
                      key={index}
                      onClick={() => addSkill(skill)}
                      className="w-full px-4 py-3 text-left text-white hover:bg-gray-700 transition-all flex items-center gap-3 border-b border-gray-700 last:border-b-0"
                    >
                      <Plus className="w-4 h-4 text-gray-100" />
                      <span className="font-medium">{skill}</span>
                    </button>
                  ))}
                </div>
              )}
          </div>

          <div className="mt-4">
            <p className="text-sm text-gray-400 mb-3">Popular Skills:</p>
            <div className="flex flex-wrap gap-2">
              {["React JS", "Node JS", "Python", "Java", "Data Structures"].map(
                (skill) =>
                  !userSkills.some((s) => s.name === skill) && (
                    <button
                      key={skill}
                      onClick={() => addSkill(skill)}
                      className="px-4 py-2 bg-gray-700/80 hover:bg-gray-600 text-white rounded-lg text-sm transition-all border border-gray-600 hover:border-emerald-500"
                    >
                      + {skill}
                    </button>
                  )
              )}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {userSkills.map((skill) => (
            <div
              key={skill.id}
              id={`skill-${skill.id}`}
              className="bg-[#10151B] backdrop-blur-sm rounded-xl border border-gray-600/50 overflow-hidden transition-all hover:border-gray-500 shadow-lg"
            >
              <div className="p-5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-lg">
                      <Activity className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-white">
                          {skill.name}
                        </h3>
                        {skill.rejections >= 3 && (
                          <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs font-semibold rounded-full flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            Needs Work
                          </span>
                        )}
                        {skill.trend === "improving" && (
                          <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full">
                            ↗ Improving
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {skill.mentorConnections} Mentors
                        </span>
                        <span className="flex items-center gap-1">
                          <Award className="w-4 h-4" />
                          {skill.totalInterviews} Interviews
                        </span>
                        <span className="flex items-center gap-1">
                          <TrendingDown className="w-4 h-4 text-red-400" />
                          {skill.rejections} Rejections
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setExpandedSkill(
                          expandedSkill === skill.id ? null : skill.id
                        )
                      }
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-all flex items-center gap-2"
                    >
                      {expandedSkill === skill.id ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          Hide
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          Details
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => removeSkill(skill.id)}
                      className="p-2 hover:bg-red-500/20 rounded-lg transition-all group"
                    >
                      <X className="w-5 h-5 text-gray-400 group-hover:text-red-400" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedSkill === skill.id && (
                <div className="px-6 pb-6 space-y-6 border-t border-gray-700 pt-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Proficiency Level</span>
                      <span className="text-gray-100 font-bold">
                        {skill.proficiency}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-gray-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 transition-all duration-500 rounded-full"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <TrendingDown className="w-5 h-5 text-gray-100" />
                        Interview Performance
                      </h4>
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={getInterviewData(skill)}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="month" stroke="#9ca3af" />
                          <YAxis stroke="#9ca3af" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1f2937",
                              border: "none",
                              borderRadius: "8px",
                              color: "#fff",
                            }}
                          />
                          <Bar
                            dataKey="success"
                            fill="#10b981"
                            name="Success"
                          />
                          <Bar dataKey="failed" fill="#ef4444" name="Failed" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Users className="w-5 h-5 text-gray-100" />
                        Mentor Connections
                      </h4>
                      <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={getMentorGrowth(skill)}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="month" stroke="#9ca3af" />
                          <YAxis stroke="#9ca3af" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1f2937",
                              border: "none",
                              borderRadius: "8px",
                              color: "#fff",
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="count"
                            stroke="#10b981"
                            strokeWidth={3}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                    <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Star className="w-5 h-5 text-gray-100" />
                      Overall Competency Analysis
                    </h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <RadarChart data={getSkillComparison(skill)}>
                        <PolarGrid stroke="#374151" />
                        <PolarAngleAxis dataKey="skill" stroke="#9ca3af" />
                        <PolarRadiusAxis stroke="#9ca3af" />
                        <Radar
                          name="Level"
                          dataKey="value"
                          stroke="#10b981"
                          fill="#10b981"
                          fillOpacity={0.6}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1f2937",
                            border: "none",
                            borderRadius: "8px",
                            color: "#fff",
                          }}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  {skill.rejections >= 3 &&
                    showCourseSuggestion === skill.id && (
                      <div className="bg-gradient-to-r from-red-900/80 to-orange-900/80 border-2 border-red-600/50 rounded-xl p-6">
                        <div className="flex items-start gap-4 mb-6">
                          <AlertTriangle className="w-10 h-10 text-red-400 flex-shrink-0" />
                          <div>
                            <h4 className="text-xl font-bold text-white mb-2">
                              ⚠ Urgent: Skill Improvement Required!
                            </h4>
                            <p className="text-red-100 mb-2">
                              You have{" "}
                              <strong>{skill.rejections} interviews</strong> in
                              rejected for <strong>{skill.name}</strong>.
                            </p>
                            <p className="text-orange-200 font-semibold">
                              💡 Recommendation: Purchase one of the courses
                              below and improve your skills!!
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h5 className="text-lg font-bold text-white flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-gray-100" />
                            Recommended Courses for {skill.name}
                          </h5>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {recommendedCourses.map((course) => (
                              <div
                                key={course.id}
                                className="bg-gradient-to-br from-gray-800 to-gray-900 p-5 rounded-xl border-2 border-emerald-500/30 hover:border-emerald-400 transition-all"
                              >
                                <div className="flex justify-between items-start mb-3">
                                  <h6 className="text-white font-bold text-lg">
                                    {course.title}
                                  </h6>
                                </div>

                                <p className="text-gray-300 text-sm mb-3">
                                  by {course.instructor}
                                </p>

                                <div className="flex items-center gap-2 mb-3">
                                  <span className="text-gray-500 line-through">
                                    {course.price}
                                  </span>
                                  <span className="text-green-400 text-2xl font-bold">
                                    {course.discount}
                                  </span>
                                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full font-semibold">
                                    67% OFF
                                  </span>
                                </div>

                                <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
                                  <div className="text-center">
                                    <p className="text-yellow-400 font-bold">
                                      ⭐ {course.rating}
                                    </p>
                                    <p className="text-gray-400 text-xs">
                                      Rating
                                    </p>
                                  </div>
                                  <div className="text-center">
                                    <p className="text-white font-bold">
                                      {course.students}
                                    </p>
                                    <p className="text-gray-400 text-xs">
                                      Students
                                    </p>
                                  </div>
                                  <div className="text-center">
                                    <p className="text-white font-bold">
                                      {course.duration}
                                    </p>
                                    <p className="text-gray-400 text-xs">
                                      Duration
                                    </p>
                                  </div>
                                </div>

                                <div className="mb-4">
                                  <p className="text-sm text-gray-400 mb-2">
                                    Includes:
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {course.includes.map((item, idx) => (
                                      <span
                                        key={idx}
                                        className="px-2 py-1 bg-gray-700 text-emerald-300 text-xs rounded"
                                      >
                                        ✓ {item}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                <button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105 shadow-lg">
                                  Enroll Now & Crack Your Next Interview
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                  {skill.rejections >= 3 &&
                    showCourseSuggestion !== skill.id && (
                      <button
                        onClick={() => setShowCourseSuggestion(skill.id)}
                        className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                      >
                        <BookOpen className="w-5 h-5" />
                        View Recommended Courses to Improve
                      </button>
                    )}
                </div>
              )}
            </div>
          ))}
        </div>

        {userSkills.length === 0 && (
          <div className="bg-[#10151B] backdrop-blur-sm rounded-xl border border-gray-600/50 p-12 text-center shadow-xl">
            <Award className="w-20 h-20 text-gray-200 mx-auto mb-4 opacity-50" />
            <h3 className="text-2xl font-bold text-white mb-2">
              No Skills Added Yet
            </h3>
            <p className="text-gray-400">
              Start by adding your skills using the search bar above
            </p>
          </div>
        )}
      </div>
    </div>
  );
}