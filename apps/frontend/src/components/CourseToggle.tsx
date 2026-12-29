import { SetStateAction } from "react";
import { GraduationCap } from "lucide-react";
import { Course } from "../hooks/course";

interface CourseToggleProps {
  loading: boolean;
  courses: Course[];
  selectedCourse?: Course;
  setSelectedCourse: (course: SetStateAction<Course | undefined>) => void;
}

export function CourseToggle({
  loading,
  setSelectedCourse,
  selectedCourse,
  courses,
}: CourseToggleProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-400">
        Loading courses...
      </div>
    );
  }

  if (!courses.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 px-3 py-2 text-xs font-medium text-slate-400">
        No enrolled courses
      </div>
    );
  }

  return (
    <div className="relative flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
      <GraduationCap className="h-4 w-4 shrink-0 text-indigo-600" />
      <select
        className="bg-transparent pr-2 text-sm font-semibold text-slate-700 outline-none"
        value={selectedCourse?.id ?? ""}
        onChange={(e) => {
          const course = courses.find((c) => c.id === e.target.value);
          setSelectedCourse(course);
        }}
      >
        {courses.map((course) => (
          <option key={course.id} value={course.id}>
            {course.title}
          </option>
        ))}
      </select>
    </div>
  );
}
