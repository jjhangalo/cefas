"use client";

import { CourseCard, CourseCardSkeleton } from "@/components/ui/course";
import { fetchCourses } from "@/hooks/courses";
import Course from "@/types/course";
import { useEffect, useState } from "react";

export default function Courses() {
    const [courses, setCourses] = useState<Array<Course>>([]);
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        setTimeout(
            async () => {
                setCourses(await fetchCourses());
                setLoading(false)
            },
            2000
        );
    }, []);

    return (
        <div className="px-3 py-2 gap-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {loading && Array.from({length: 12}, (_, i) => (<CourseCardSkeleton key={i} />))}
        {!loading && courses.map((course) => (
            <CourseCard key={course.id} course={course} />
        ))}
        </div>
    );
}
