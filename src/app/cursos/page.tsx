"use client";

import { CourseCard } from "@/components/ui/course";
import { fetchCourses } from "@/hooks/courses";
import Course from "@/types/course";
import { useEffect, useState } from "react";

export default function Courses() {
    const [courses, setCourses] = useState<Array<Course>>([]);

    useEffect(() => {
        ( async () => {
            setCourses(await fetchCourses());
        } )()
    }, []);

    return (
        <div className="px-3 py-2 gap-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {courses.map((course) => (
                <CourseCard course={course} key={course.id} />
            ))}
        </div>
    );
}
