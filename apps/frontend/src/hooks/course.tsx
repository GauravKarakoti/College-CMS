import axios from "axios"
import { useEffect, useState } from "react"

export interface Course {
    id: string,
    slug: string,
    title: string
}
export const useCourses = () => {
    const [loading, setLoading] = useState(true);
    const [courses, setCourses] = useState<Course[]>([]);
    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/courses`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("campusflow_token")}`
            }
        })
            .then(res => {
                setCourses(res.data.courses);
                setLoading(false);
            })
    }, []);
    return {loading, courses}
}
export const useCourse = () => {
    const{loading, courses} = useCourses();
    const [selectedCourse, setSelectedCourse] = useState<Course>();
    useEffect(() => {
        setSelectedCourse(courses[0])
    }, [courses]);
    return {
        loading, selectedCourse, setSelectedCourse
    }
}