import { SetStateAction } from "react";
import { Course, useCourse, useCourses } from "../hooks/course";

export function CourseToggle({loading, setSelectedCourse, selectedCourse, courses}: {loading: boolean, setSelectedCourse: (course: SetStateAction<Course | undefined>) => void, selectedCourse: Course, courses: Course[]}) {
    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <select
                value={selectedCourse?.id ?? ""}
                onChange={(e) => {
                    const course = courses.find(
                        (c) => c.id === e.target.value
                    );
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