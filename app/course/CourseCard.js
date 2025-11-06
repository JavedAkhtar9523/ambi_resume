import { BarChart2 } from "lucide-react";

export default function CourseCard({ data }) {
  const {
    title,
    instructor,
    hours,
    rating,
    reviews,
    lessonsCompleted,
    totalLessons,
    notes,
    tags,
    status,
    level,
    progress,
    nextLesson,
    lastAccess,
  } = data;

  return (
    <div className="bg-[#1e293b] rounded-xl p-5 shadow-lg border border-[#334155]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`h-12 w-12 flex items-center justify-center text-2xl rounded-full ${
              level === "Advanced" ? "bg-pink-500/20" : "bg-blue-500/20"
            }`}
          >
            {level === "Advanced" ? "🎨" : "💻"}
          </div>
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-gray-400">
              {instructor} • Last accessed: {lastAccess}
            </p>
          </div>
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded-md ${
            status === "Completed"
              ? "bg-green-700/20 text-green-400"
              : "bg-yellow-700/20 text-yellow-400"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-400">
        <span>{hours} hours</span>
        <span>⭐ {rating} ({reviews})</span>
        <span>
          {lessonsCompleted}/{totalLessons} lessons
        </span>
        <span>📝 {notes} notes</span>
      </div>

      {nextLesson && (
        <div className="mt-3 bg-[#334155] p-2 rounded-md text-sm text-gray-300">
          <strong>Next Lesson:</strong> {nextLesson}
        </div>
      )}

      <div className="flex gap-2 mt-3 flex-wrap">
        {tags.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 text-xs border border-gray-500 rounded-md text-gray-300"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="w-full bg-gray-700 h-2 rounded-full">
          <div
            className="h-2 bg-blue-500 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-right text-xs text-gray-400 mt-1">{progress}%</p>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex gap-3">
        {status === "Completed" ? (
          <>
            <button className="px-4 py-2 bg-blue-600 text-sm rounded-md">
              Review Course
            </button>
            <button className="px-4 py-2 bg-yellow-500 text-sm rounded-md text-black">
              View Certificate
            </button>
          </>
        ) : (
          <button className="px-4 py-2 bg-blue-600 text-sm rounded-md">
            Continue Learning
          </button>
        )}
        <button className="px-4 py-2 bg-[#334155] text-sm rounded-md flex items-center gap-2">
          <BarChart2 className="w-4 h-4" /> Details
        </button>
      </div>
    </div>
  );
}
