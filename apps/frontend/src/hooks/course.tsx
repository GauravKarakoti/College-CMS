import axios from "axios";
import { useCallback, useEffect, useState } from "react";

export const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/+$/, "");

export interface Course {
  id: string;
  slug: string;
  title: string;
}

export const useCourses = () => {
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<Course[]>([]);
  const [error, setError] = useState("");

  const fetchCourses = useCallback(async () => {
    const token = localStorage.getItem("campusflow_token");
    if (!token) {
      setCourses([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${API_BASE_URL}/user/courses`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCourses(res.data.courses || []);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load courses");
      setCourses([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return { loading, courses, error, refetch: fetchCourses };
};

export const useCourse = () => {
  const { loading, courses, error, refetch } = useCourses();
  const [selectedCourse, setSelectedCourse] = useState<Course | undefined>(undefined);

  useEffect(() => {
    if (courses.length > 0 && !selectedCourse) {
      setSelectedCourse(courses[0]);
    }
  }, [courses, selectedCourse]);

  return {
    loading,
    courses,
    error,
    selectedCourse,
    setSelectedCourse,
    refetch,
  };
};
